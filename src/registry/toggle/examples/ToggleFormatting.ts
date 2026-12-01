import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Toggle } from "#ui/toggle"

const ToggleFormattingMessage = UiSchema.TaggedEnum({
  ToggledBold: { pressed: Schema.Boolean },
  ToggledItalic: { pressed: Schema.Boolean },
  ToggledUnderline: { pressed: Schema.Boolean }
})

export const ToggleFormatting = Html.component({
  name: "ToggleFormatting",
  model: Schema.Struct({ bold: Schema.Boolean, italic: Schema.Boolean, underline: Schema.Boolean }),
  message: ToggleFormattingMessage
}).make({
  init: () => ({ bold: true, italic: false, underline: false }),
  update: {
    ToggledBold: ($, { pressed }) => $.evolve({ bold: pressed }),
    ToggledItalic: ($, { pressed }) => $.evolve({ italic: pressed }),
    ToggledUnderline: ($, { pressed }) => $.evolve({ underline: pressed })
  },
  view: (h, model) => {
    const icon = (d: string) =>
      h.el("svg")
        .attrs({
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2",
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          "aria-hidden": "true"
        })
        .children(h.el("path").attr("d", d))

    return h.div.class("flex flex-col items-center gap-4").children(
      h.div.class("flex items-center gap-1").children(
        Toggle(h, {
          props: { pressed: model.bold },
          onToggle: ({ pressed }) => ToggleFormattingMessage.ToggledBold({ pressed })
        })
          .attr("aria-label", "Bold")
          .children(icon("M7 5h6a3.5 3.5 0 0 1 0 7H7zM7 12h7a3.5 3.5 0 0 1 0 7H7z")),
        Toggle(h, {
          props: { pressed: model.italic },
          onToggle: ({ pressed }) => ToggleFormattingMessage.ToggledItalic({ pressed })
        })
          .attr("aria-label", "Italic")
          .children(icon("M19 4h-9M14 20H5M15 4 9 20")),
        Toggle(h, {
          props: { pressed: model.underline },
          onToggle: ({ pressed }) => ToggleFormattingMessage.ToggledUnderline({ pressed })
        })
          .attr("aria-label", "Underline")
          .children(icon("M6 4v6a6 6 0 0 0 12 0V4M4 20h16"))
      ),
      h.p
        .class("text-[15px]")
        .style({
          fontWeight: model.bold ? "600" : "400",
          fontStyle: model.italic ? "italic" : "normal",
          textDecoration: model.underline ? "underline" : "none"
        })
        .children("The quick brown fox jumps over the lazy dog.")
    )
  }
})
