import { beforeAll, describe, expect, it } from "vitest"
import { baseItem } from "../prerender/registry.ts"
import { prerender } from "../src/prerender.ts"

/**
 * Every Showcase's Installation section: a CLI tab with the namespaced
 * `shadcn add` command at the pinned CLI version, and a Manual tab with the
 * Component file and links to the Component files it builds on.
 */
type Page = Awaited<ReturnType<typeof prerender>>["pages"][number]
let components: ReadonlyArray<Page>

beforeAll(async () => {
  const site = await prerender()
  components = site.pages.filter((page) => page.meta.kind === "component")
}, 60_000)

const page = (slug: string) => components.find((page) => page.path === `/components/${slug}`)!
const between = (text: string, from: string, to: string): string => text.slice(text.indexOf(from), text.indexOf(to))

describe("installation tabs", () => {
  it("draws CLI and Manual tabs with the namespaced command on every Showcase", () => {
    expect(components.length).toBeGreaterThan(40)
    for (const { path, html } of components) {
      const slug = path.split("/").pop()!
      expect(html, path).toMatch(/role="tab"[^>]*>CLI</)
      expect(html, path).toMatch(/role="tab"[^>]*>Manual</)
      expect(html, path).toContain(`pnpm dlx shadcn@4.23.1 add @effectcn/${slug}`)
      expect(html, path).not.toMatch(/shadcn@[\d.]+ add (?!@effectcn\/)/)
    }
  })

  it("offers pnpm, npm and bun", () => {
    const html = page("button").html
    for (const manager of ["pnpm", "npm", "bun"]) expect(html).toMatch(new RegExp(`role="tab"[^>]*>${manager}<`))
  })

  it("links the Component files a file builds on in the Manual tab", () => {
    const html = page("date-picker").html
    const manual = html.slice(html.indexOf(`id="install-manual"`), html.indexOf(`id="usage"`))
    expect(manual.length).toBeGreaterThan(0)
    expect(manual).toContain(`href="/components/calendar"`)
    expect(manual).toContain(`href="/components/date-field"`)
    expect(manual).toContain("src/ui/date-picker.ts")
  })

  it("names, in the Manual tab and in the Markdown twin, every file and package the base item installs", async () => {
    const base = await baseItem(new URL("../", import.meta.url).pathname)
    const files = [...base.files.map((file) => file.target ?? `src/${file.path}`), "src/styles/tailwind.css"]
    expect(files).toContain("src/lib/cn.ts")
    const { html, markdown } = page("separator")
    const manual = between(html, `id="install-manual"`, `id="usage"`)
    const byHand = between(markdown!, "## Installation", "## Usage")
    for (const [where, text] of [["Manual tab", manual], ["Markdown twin", byHand]] as const) {
      expect(text.length, where).toBeGreaterThan(0)
      for (const file of files) expect(text, `${where}: ${file}`).toContain(file)
      for (const name of base.dependencies ?? []) expect(text, `${where}: ${name}`).toContain(name)
    }
  })
})
