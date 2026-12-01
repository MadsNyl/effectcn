import { Html } from "@effect/ui/html"
import { ScrollArea } from "@effect/ui-kit"
import { Schema } from "effect"
import { ScrollAreaContent, ScrollAreaRoot, ScrollAreaScrollbar, ScrollAreaViewport } from "#ui/scroll-area"
import { Separator } from "#ui/separator"

const versions = Array.from({ length: 30 }, (_, index) => `v0.${30 - index}.0`)

export const ScrollAreaVertical = Html.component({
  name: "ScrollAreaVertical",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    ScrollArea(h, {
      view: (scrollArea) =>
        ScrollAreaRoot(h, scrollArea, { class: "h-72 w-56" }).children(
          ScrollAreaViewport(h, scrollArea).children(
            ScrollAreaContent(h, scrollArea, { class: "p-4" }).children(
              h.h4.class("m-0 mb-3 text-sm font-medium").children("Releases"),
              versions.flatMap((version, index) => [
                index > 0 ? Separator(h, { class: "my-2" }) : undefined,
                h.div.class("font-mono text-[13px]").children(version)
              ])
            )
          ),
          ScrollAreaScrollbar(h, scrollArea)
        )
    })
})
