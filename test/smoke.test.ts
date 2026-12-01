import { Html, HtmlServer } from "@effect/ui/html"
import { Effect, Schema } from "effect"
import { describe, expect, it } from "vitest"
import type { ComponentEntry } from "../src/lib/registry.ts"

/**
 * Renders every example of every registry entry on the server. It catches
 * what the type checker can't: a second unkeyed child, a click handler that
 * clashes with a part, an example that throws at render.
 *
 * Run one page with `pnpm vitest run -t "<slug>/"`.
 */
const modules = import.meta.glob<{ readonly entry: ComponentEntry }>("../src/registry/*/index.ts", { eager: true })

for (const { entry } of Object.values(modules)) {
  describe(`${entry.slug}/`, () => {
    it("has examples and a source", () => {
      expect(entry.examples.length).toBeGreaterThanOrEqual(3)
      expect(entry.source.raw.length).toBeGreaterThan(0)
      expect(new Set(entry.examples.map((example) => example.id)).size).toBe(entry.examples.length)
    })
    for (const example of entry.examples) {
      it(`renders ${example.id}`, async () => {
        const Host = Html.component({
          name: "Host",
          model: Schema.Struct({}),
          message: Schema.Never
        }).make({
          init: () => ({}),
          update: ($) => $.model,
          view: (h) => h.div.children(example.render(h))
        })
        const { html } = await Effect.runPromise(HtmlServer.renderToHtml(Host, {}))
        expect(html.length).toBeGreaterThan(20)
      })
    }
  })
}
