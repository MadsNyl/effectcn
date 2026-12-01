import { Html, HtmlServer } from "@effect/ui/html"
import { Effect, Schema } from "effect"
import { describe, expect, it } from "vitest"
import type { Showcase } from "../src/lib/showcase.ts"

/**
 * Renders every example of every Showcase on the server. It catches
 * what the type checker can't: a second unkeyed child, a click handler that
 * clashes with a part, an example that throws at render.
 *
 * Run one page with `pnpm vitest run -t "<slug>/"`.
 */
const modules = import.meta.glob<{ readonly showcase: Showcase }>("../src/showcase/*/index.ts", { eager: true })

for (const { showcase } of Object.values(modules)) {
  describe(`${showcase.slug}/`, () => {
    it("has examples and a source", () => {
      expect(showcase.examples.length).toBeGreaterThanOrEqual(3)
      expect(showcase.source.raw.length).toBeGreaterThan(0)
      expect(new Set(showcase.examples.map((example) => example.id)).size).toBe(showcase.examples.length)
    })
    for (const example of showcase.examples) {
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
