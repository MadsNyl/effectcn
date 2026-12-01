import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Toggle } from "#ui/toggle"

const ToggleBasicMessage = UiSchema.TaggedEnum({ ToggledBold: { pressed: Schema.Boolean } })

export const ToggleBasic = Html.component({
  name: "ToggleBasic",
  model: Schema.Struct({ bold: Schema.Boolean }),
  message: ToggleBasicMessage
}).make({
  init: () => ({ bold: false }),
  update: {
    ToggledBold: ($, { pressed }) => $.evolve({ bold: pressed })
  },
  view: (h, model) =>
    // The name stays "Bold" in both states: aria-pressed says which one it is in.
    Toggle(h, {
      props: { pressed: model.bold },
      onToggle: ({ pressed }) => ToggleBasicMessage.ToggledBold({ pressed })
    })
      .attr("aria-label", "Bold")
      .children(
        h.el("svg")
          .attrs({
            viewBox: "0 0 24 24",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "2.5",
            "stroke-linecap": "round",
            "stroke-linejoin": "round",
            "aria-hidden": "true"
          })
          .children(h.el("path").attr("d", "M7 5h6a3.5 3.5 0 0 1 0 7H7zM7 12h7a3.5 3.5 0 0 1 0 7H7z"))
      )
})
