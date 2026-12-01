import { Html } from "@effect/ui/html"
import { ScrollArea } from "@effect/ui-kit"
import { Schema } from "effect"
import { ScrollAreaContent, ScrollAreaRoot, ScrollAreaScrollbar, ScrollAreaViewport } from "#ui/scroll-area"

const lines = Array.from({ length: 24 }, (_, index) => `${String(index + 1).padStart(2, "0")}  log line ${index + 1}`)

export const ScrollAreaAlwaysVisible = Html.component({
  name: "ScrollAreaAlwaysVisible",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    ScrollArea(h, {
      // The end edge counts as reached 24px early.
      props: { overflowEdgeThreshold: { yEnd: 24 } },
      view: (scrollArea) =>
        h.div.class("flex flex-col items-center gap-4").children(
          ScrollAreaRoot(h, scrollArea, { class: "h-52 w-64 bg-muted" }).children(
            ScrollAreaViewport(h, scrollArea).children(
              ScrollAreaContent(h, scrollArea, { class: "p-3 pr-5 font-mono text-xs leading-6 whitespace-pre" }).children(
                lines.map((line) => h.div.children(line))
              )
            ),
            ScrollAreaScrollbar(h, scrollArea, { keepMounted: true, visibility: "always" })
          ),
          h.p.class("m-0 text-xs text-muted-foreground").children(
            !scrollArea.hasOverflowY
              ? "Everything fits"
              : scrollArea.overflowYEnd
              ? "More below"
              : "You reached the end"
          )
        )
    })
})
