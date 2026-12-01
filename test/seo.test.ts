import { beforeAll, describe, expect, it } from "vitest"
import { prerender } from "../src/prerender.ts"

/**
 * Renders every route as the build does and checks what a crawler reads:
 * one title, description and canonical URL per page, each unique, structured
 * data that parses, one `<h1>`, and the Markdown files for language models.
 */
type Prerendered = Awaited<ReturnType<typeof prerender>>
let site: Prerendered

beforeAll(async () => {
  site = await prerender()
}, 60_000)

const tags = (html: string, pattern: RegExp): ReadonlyArray<string> => [...html.matchAll(pattern)].map((match) => match[1]!)

describe("prerender", () => {
  it("gives every page a unique title, description and canonical URL", () => {
    const pages = site.pages.filter((page) => page.meta.path !== undefined)
    expect(pages.length).toBeGreaterThan(40)
    for (const page of pages) {
      expect(tags(page.head, /<title[^>]*>([^<]+)<\/title>/g), page.path).toHaveLength(1)
      expect(tags(page.head, /<meta name="description" content="([^"]+)"/g), page.path).toHaveLength(1)
      expect(tags(page.head, /<link rel="canonical" href="([^"]+)"/g), page.path).toEqual([`${site.origin}${page.path}`])
      expect(page.meta.description.length, page.path).toBeLessThanOrEqual(210)
    }
    expect(new Set(pages.map((page) => page.meta.title)).size).toBe(pages.length)
    expect(new Set(pages.map((page) => page.meta.description)).size).toBe(pages.length)
  })

  it("writes structured data that parses and names the page", () => {
    for (const page of site.pages.filter((page) => page.meta.path !== undefined)) {
      const blocks = tags(page.head, /<script type="application\/ld\+json"[^>]*>(.*?)<\/script>/g)
      expect(blocks, page.path).toHaveLength(1)
      const graph = JSON.parse(blocks[0]!)["@graph"] as ReadonlyArray<{ "@type": string }>
      const types = graph.map((node) => node["@type"])
      if (page.meta.kind === "home") expect(types).toEqual(expect.arrayContaining(["WebSite", "Organization"]))
      if (page.meta.kind === "component" || page.meta.kind === "doc") {
        expect(types).toEqual(expect.arrayContaining(["TechArticle", "BreadcrumbList"]))
      }
    }
  })

  it("draws one <h1> on every page, and the code of every example", () => {
    for (const page of site.pages) {
      expect(tags(page.html, /<(h1)[\s>]/g), page.path).toHaveLength(1)
    }
    const select = site.pages.find((page) => page.path === "/components/select")!
    expect(select.html).toContain("SelectScrollable")
    expect(select.markdown).toContain("export const SelectTrigger")
  })

  it("keeps the not-found page out of the index", () => {
    const notFound = site.pages.find((page) => page.path === "/404")!
    expect(notFound.head).toContain(`<meta name="robots" content="noindex"`)
    expect(notFound.head).not.toContain(`rel="canonical"`)
  })

  it("lists every doc and component in llms.txt", () => {
    for (const page of site.pages) {
      if (page.meta.markdown !== undefined) expect(site.llmsTxt).toContain(`${site.origin}${page.meta.markdown}`)
    }
    expect(site.llmsTxt.startsWith("# effectcn\n\n> ")).toBe(true)
  })
})
