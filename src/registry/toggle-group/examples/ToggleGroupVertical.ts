import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { ToggleGroup } from "@effect/ui-kit"
import { Schema } from "effect"
import { ToggleGroupItem, ToggleGroupRoot } from "#ui/toggle-group"

const ToggleGroupVerticalMessage = UiSchema.TaggedEnum({
  ToggledTool: { value: Schema.Array(Schema.String) }
})

const tools = [
  { value: "select", label: "Select", d: "M5 3l14 7-6 2-2 6z" },
  { value: "pen", label: "Pen", d: "M4 20h4L19 9l-4-4L4 16v4zM13.5 6.5l4 4" },
  { value: "shape", label: "Rectangle", d: "M5 5h14v14H5z" },
  { value: "text", label: "Text", d: "M5 6V4h14v2M12 4v16M9 20h6" }
]

export const ToggleGroupVertical = Html.component({
  name: "ToggleGroupVertical",
  model: Schema.Struct({ tool: Schema.Array(Schema.String) }),
  message: ToggleGroupVerticalMessage
}).make({
  init: () => ({ tool: ["select"] }),
  update: {
    ToggledTool: ($, { value }) => $.evolve({ tool: value })
  },
  view: (h, model) =>
    // A vertical group moves with Down and Up instead of Right and Left.
    ToggleGroup(h, {
      props: { value: model.tool, items: tools.map(({ value }) => ({ value })), orientation: "vertical" },
      onEmit: { Toggled: ({ value }) => ToggleGroupVerticalMessage.ToggledTool({ value }) },
      view: (toggleGroup) =>
        ToggleGroupRoot(h, toggleGroup, { variant: "outline" }).attr("aria-label", "Tool")
          .children(
            tools.map(({ d, label, value }) =>
              ToggleGroupItem(h, toggleGroup, { value }).children(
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
                  .children(h.el("path").attr("d", d)),
                label
              )
            )
          )
    })
})
