import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { ToggleGroup } from "@effect/ui-kit"
import { Schema } from "effect"
import { ToggleGroupItem, ToggleGroupRoot } from "#ui/toggle-group"

const ToggleGroupMultipleMessage = UiSchema.TaggedEnum({
  ToggledFormat: { value: Schema.Array(Schema.String) }
})

const formats = [
  { value: "bold", label: "Bold", d: "M7 5h6a3.5 3.5 0 0 1 0 7H7zM7 12h7a3.5 3.5 0 0 1 0 7H7z" },
  { value: "italic", label: "Italic", d: "M19 4h-9M14 20H5M15 4 9 20" },
  { value: "underline", label: "Underline", d: "M6 4v6a6 6 0 0 0 12 0V4M4 20h16" },
  { value: "strike", label: "Strikethrough", d: "M16 5H9a3 3 0 0 0-2.8 4M4 12h16M14 12a3.5 3.5 0 0 1 0 7H6" }
]

export const ToggleGroupMultiple = Html.component({
  name: "ToggleGroupMultiple",
  model: Schema.Struct({ formats: Schema.Array(Schema.String) }),
  message: ToggleGroupMultipleMessage
}).make({
  init: () => ({ formats: ["bold", "italic"] }),
  update: {
    ToggledFormat: ($, { value }) => $.evolve({ formats: value })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-4").children(
      ToggleGroup(h, {
        props: { value: model.formats, items: formats.map(({ value }) => ({ value })), multiple: true },
        onEmit: { Toggled: ({ value }) => ToggleGroupMultipleMessage.ToggledFormat({ value }) },
        view: (toggleGroup) =>
          ToggleGroupRoot(h, toggleGroup).attr("aria-label", "Text formatting").children(
            formats.map(({ d, label, value }) =>
              ToggleGroupItem(h, toggleGroup, { value })
                .attr("aria-label", label)
                .children(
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
                )
            )
          )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(
        model.formats.length === 0 ? "Plain text" : model.formats.join(", ")
      )
    )
})
