import { readFileSync } from "node:fs"
import { beforeAll, describe, expect, it } from "vitest"
import { prerender } from "../src/prerender.ts"

/**
 * Dark mode is the `dark` class on the root element (and on a theme card), as
 * the shadcn CLI writes it. `data-theme` picks the theme.
 */
const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8")

let theming: string

beforeAll(async () => {
  const site = await prerender()
  theming = site.pages.find((page) => page.path === "/docs/theming")!.html
}, 60_000)

describe("dark mode", () => {
  it("defines Tailwind's dark variant by the class", () => {
    expect(read("src/styles/tailwind.css")).toContain("@custom-variant dark (&:is(.dark *));")
  })

  it("sets the class before first paint and in the theme snippet", () => {
    expect(read("index.html")).toContain(`classList.toggle("dark"`)
    expect(read("snippets/theme.html")).toMatch(/<html data-theme="[a-z]+" class="dark">/)
  })

  it("draws each theme card's dark side with the class", () => {
    expect(theming).toMatch(/class="theme-card dark" data-theme="cornflower"/)
    expect(theming).toMatch(/class="theme-card light" data-theme="cornflower"/)
  })

  it("leaves no data-mode anywhere", () => {
    for (const file of ["index.html", "snippets/theme.html", "src/App.ts", "src/main.ts", "src/pages/DocsPage.ts",
      "src/styles/tokens.css", "src/styles/themes.css", "src/styles/site.css", "src/styles/tailwind.css"]) {
      expect(read(file), file).not.toMatch(/data-mode|dataset\.mode/)
    }
    expect(theming).not.toContain("data-mode")
  })
})
