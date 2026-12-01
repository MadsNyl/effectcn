import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Separator } from "#ui/separator"

export const SeparatorBasic = Html.component({
  name: "SeparatorBasic",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("flex w-full max-w-xs flex-col gap-4").children(
      h.div.children(
        h.h4.class("m-0 text-sm font-medium").children("Effect UI Kit"),
        h.p.class("m-0 text-[13px] text-muted-foreground").children("Headless components for Effect UI.")
      ),
      Separator(h),
      h.div.class("flex items-center gap-4 text-[13px] [&_a]:no-underline [&_a]:underline-offset-4 [&_a]:hover:underline")
        .children(
          h.a.attr("href", "#").children("Blog"),
          Separator(h, { props: { orientation: "vertical" } }),
          h.a.attr("href", "#").children("Docs"),
          Separator(h, { props: { orientation: "vertical" } }),
          h.a.attr("href", "#").children("Source")
        )
    )
})
