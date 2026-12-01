import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { ToggleGroup } from "@effect/ui-kit"
import { Schema } from "effect"
import { ToggleGroupItem, ToggleGroupRoot } from "#ui/toggle-group"

const ToggleGroupSingleMessage = UiSchema.TaggedEnum({
  ToggledAlignment: { value: Schema.Array(Schema.String) }
})

const alignments = [
  { value: "left", label: "Align left", d: "M21 6H3M15 12H3M17 18H3" },
  { value: "center", label: "Align center", d: "M21 6H3M17 12H7M19 18H5" },
  { value: "right", label: "Align right", d: "M21 6H3M21 12H9M21 18H7" }
]

export const ToggleGroupSingle = Html.component({
  name: "ToggleGroupSingle",
  model: Schema.Struct({ alignment: Schema.Array(Schema.String) }),
  message: ToggleGroupSingleMessage
}).make({
  init: () => ({ alignment: ["left"] }),
  update: {
    ToggledAlignment: ($, { value }) => $.evolve({ alignment: value })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-4").children(
      ToggleGroup(h, {
        props: { value: model.alignment, items: alignments.map(({ value }) => ({ value })) },
        onEmit: { Toggled: ({ value }) => ToggleGroupSingleMessage.ToggledAlignment({ value }) },
        view: (toggleGroup) =>
          ToggleGroupRoot(h, toggleGroup).attr("aria-label", "Text alignment").children(
            alignments.map(({ d, label, value }) =>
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
                      "aria-hidden": "true"
                    })
                    .children(h.el("path").attr("d", d))
                )
            )
          )
      }),
      // Pressing the pressed item releases it, so the value can be empty.
      h.p.class("text-xs text-muted-foreground tabular-nums").children(
        model.alignment.length === 0 ? "No alignment" : `Aligned ${model.alignment.join(", ")}`
      )
    )
})
