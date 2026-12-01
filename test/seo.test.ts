import { beforeAll, describe, expect, it } from "vitest"
import { readFileSync } from "node:fs"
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
  it("gives every Markdown twin and llms.txt line the component's add command", () => {
    for (const page of site.pages.filter((page) => page.path.startsWith("/components/"))) {
      const slug = page.path.slice("/components/".length)
      const command = `pnpm dlx shadcn@4.23.1 add @effectcn/${slug}`
      expect(page.markdown, page.path).toContain(command)
      expect(site.llmsTxt, page.path).toContain(command)
    }
    expect(site.llmsTxt).not.toContain("no command-line installer")
  })
})

describe("docs", () => {
  const page = (slug: string) => site.pages.find((page) => page.path === `/docs/${slug}`)!.html

  it("says on the Introduction that effectcn is a registry for the shadcn CLI and the code is yours", () => {
    const html = page("introduction")
    expect(html).not.toContain("installed from a registry")
    expect(html).not.toContain("no installer")
    expect(html).toContain("registry for the shadcn CLI")
    expect(html).toContain("you own")
  })

  it("pins the CLI version wherever a page, a Markdown twin or llms.txt says shadcn add", () => {
    const texts = [...site.pages.flatMap((page) => [page.html, page.markdown ?? ""]), site.llmsTxt, site.llmsFullTxt([])]
    const mentions = texts.flatMap((text) => [...text.matchAll(/shadcn(@[\w.]*)? add/g)].map((match) => match[0]))
    expect(mentions.length).toBeGreaterThan(50)
    expect(mentions.filter((mention) => mention !== "shadcn@4.23.1 add")).toEqual([])
  })

  it("installs Button with the CLI on the Installation page", () => {
    const html = page("installation")
    expect(html).toContain("components.json")
    expect(html).toContain("base-nova")
    expect(html).toContain("https://www.effectcn.com/r/{name}.json")
    expect(html).toContain("pnpm dlx shadcn@4.23.1 add @effectcn/button")
  })

  it("pins in the guide the same Kit snapshot and effect this repo builds with", () => {
    const ours = JSON.parse(readFileSync("package.json", "utf8"))
    const create = readFileSync("snippets/create.sh", "utf8")
    for (const name of ["effect", "@effect/ui", "@effect/ui-kit"]) {
      expect(create).toContain(`${name}@${ours.dependencies[name]}`)
    }
  })
})
