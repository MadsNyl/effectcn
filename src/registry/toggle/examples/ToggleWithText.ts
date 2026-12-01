import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Toggle } from "#ui/toggle"

const ToggleWithTextMessage = UiSchema.TaggedEnum({ ToggledBookmark: { pressed: Schema.Boolean } })

export const ToggleWithText = Html.component({
  name: "ToggleWithText",
  model: Schema.Struct({ bookmarked: Schema.Boolean }),
  message: ToggleWithTextMessage
}).make({
  init: () => ({ bookmarked: false }),
  update: {
    ToggledBookmark: ($, { pressed }) => $.evolve({ bookmarked: pressed })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-4").children(
      Toggle(h, {
        variant: "outline",
        props: { pressed: model.bookmarked },
        onToggle: ({ pressed }) => ToggleWithTextMessage.ToggledBookmark({ pressed })
      })
        .children(
          h.el("svg")
            .attrs({
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2",
              "stroke-linejoin": "round",
              "data-fill": "",
              "aria-hidden": "true"
            })
            .children(h.el("path").attr("d", "M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2z")),
          "Bookmark"
        ),
      h.p.class("text-xs text-muted-foreground").children(model.bookmarked ? "Saved to your bookmarks" : "Not bookmarked")
    )
})
