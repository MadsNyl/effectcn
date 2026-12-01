import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Toggle } from "#ui/toggle"

const ToggleOutlineMessage = UiSchema.TaggedEnum({
  ToggledItalic: { pressed: Schema.Boolean },
  ToggledWrap: { pressed: Schema.Boolean }
})

export const ToggleOutline = Html.component({
  name: "ToggleOutline",
  model: Schema.Struct({ italic: Schema.Boolean, wrap: Schema.Boolean }),
  message: ToggleOutlineMessage
}).make({
  init: () => ({ italic: true, wrap: false }),
  update: {
    ToggledItalic: ($, { pressed }) => $.evolve({ italic: pressed }),
    ToggledWrap: ($, { pressed }) => $.evolve({ wrap: pressed })
  },
  view: (h, model) =>
    h.div.class("flex flex-wrap items-center gap-2.5").children(
      Toggle(h, {
        variant: "outline",
        props: { pressed: model.italic },
        onToggle: ({ pressed }) => ToggleOutlineMessage.ToggledItalic({ pressed })
      })
        .attr("aria-label", "Italic")
        .children(
          h.el("svg")
            .attrs({
              viewBox: "0 0 24 24",
              fill: "none",
              stroke: "currentColor",
              "stroke-width": "2",
              "stroke-linecap": "round",
              "aria-hidden": "true"
            })
            .children(h.el("path").attr("d", "M19 4h-9M14 20H5M15 4 9 20"))
        ),
      Toggle(h, {
        variant: "outline",
        props: { pressed: model.wrap },
        onToggle: ({ pressed }) => ToggleOutlineMessage.ToggledWrap({ pressed })
      })
        .children("Wrap lines")
    )
})
