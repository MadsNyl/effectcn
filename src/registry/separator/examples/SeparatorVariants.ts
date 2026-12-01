import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Separator } from "#ui/separator"

const variants = ["default", "strong", "dashed", "brand"] as const

export const SeparatorVariants = Html.component({
  name: "SeparatorVariants",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("flex w-full max-w-xs flex-col gap-5").children(
      variants.map((variant) =>
        h.div.class("flex flex-col gap-2").children(
          h.span.class("text-xs text-muted-foreground").children(variant),
          Separator(h, { variant })
        )
      ),
      // role="none" keeps a purely decorative rule out of the accessibility tree.
      h.div.class("flex flex-col gap-2").children(
        h.span.class("text-xs text-muted-foreground").children("decorative, role=\"none\""),
        Separator(h, { element: h.div.attr("role", "none") })
      )
    )
})
