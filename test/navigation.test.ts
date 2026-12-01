import { Html, HtmlServer } from "@effect/ui/html"
import { Effect, Schema } from "effect"
import { describe, expect, it } from "vitest"
import type { Showcase, ShowcaseExample } from "../src/lib/showcase.ts"

/**
 * Link-only lists are NavigationLinks' page; NavigationMenu's page shows
 * triggers that open panels.
 */
const modules = import.meta.glob<{ readonly showcase: Showcase }>("../src/showcase/navigation-*/index.ts", {
  eager: true
})
const find = (slug: string) => Object.values(modules).find(({ showcase }) => showcase.slug === slug)?.showcase

const render = async (example: ShowcaseExample) => {
  const Host = Html.component({ name: "Host", model: Schema.Struct({}), message: Schema.Never }).make({
    init: () => ({}),
    update: ($) => $.model,
    view: (h) => h.div.children(example.render(h))
  })
  return (await Effect.runPromise(HtmlServer.renderToHtml(Host, {}))).html
}

const trigger = /<button[^>]* aria-expanded="false"/

describe("navigation", () => {
  it("NavigationLinks has a page of at least four link-only examples", async () => {
    const links = find("navigation-links")
    expect(links?.name).toBe("NavigationLinks")
    expect(links?.examples.length).toBeGreaterThanOrEqual(4)
    for (const example of links?.examples ?? []) {
      const html = await render(example)
      expect(html).toContain("<nav")
      expect(html).toContain(`aria-current="page"`)
      expect(html).not.toMatch(trigger)
    }
  })

  it("every NavigationMenu example has a trigger that opens a panel", async () => {
    const menu = find("navigation-menu")
    expect(menu?.examples.length).toBeGreaterThanOrEqual(4)
    for (const example of menu?.examples ?? []) {
      expect(await render(example), example.id).toMatch(trigger)
    }
  })
})
