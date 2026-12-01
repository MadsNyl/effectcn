import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Button, ToggleGroup, Toolbar } from "@effect/ui-kit"
import { Schema } from "effect"
import { ToolbarButton, ToolbarRoot, ToolbarSeparator } from "#ui/toolbar"

const ToolbarVerticalMessage = UiSchema.TaggedEnum({
  ToggledTool: { value: Schema.Array(Schema.String) },
  PressedZoomIn: {},
  PressedZoomOut: {}
})

const tools = [
  { value: "select", label: "Select", icon: "m5 3 14 8-6 2-2 6Z" },
  { value: "pen", label: "Pen", icon: "M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" },
  { value: "rectangle", label: "Rectangle", icon: "M4 5h16v14H4z" },
  { value: "text", label: "Text", icon: "M5 6V4h14v2M12 4v16M9 20h6" }
]

export const ToolbarVertical = Html.component({
  name: "ToolbarVertical",
  model: Schema.Struct({ tool: Schema.String, zoom: Schema.Number }),
  message: ToolbarVerticalMessage
}).make({
  init: () => ({ tool: "select", zoom: 100 }),
  update: {
    ToggledTool: ($, { value }) => value[0] === undefined ? $.model : $.evolve({ tool: value[0] }),
    PressedZoomIn: ($) => $.evolve({ zoom: (zoom) => Math.min(400, zoom * 2) }),
    PressedZoomOut: ($) => $.evolve({ zoom: (zoom) => Math.max(25, zoom / 2) })
  },
  view: (h, model) => {
    const icon = (d: string) =>
      h.el("svg")
        .attrs({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "aria-hidden": "true" })
        .children(h.el("path").attrs({ d, "stroke-linecap": "round", "stroke-linejoin": "round" }))
    return h.div.class("flex items-center gap-6").children(
      Toolbar(h, {
        props: {
          orientation: "vertical",
          items: [...tools.map(({ value }) => ({ value })), { value: "zoom-in" }, { value: "zoom-out" }]
        },
        view: (toolbar) =>
          ToolbarRoot(h, toolbar, { label: "Tools" }).children(
            ToggleGroup(h, {
              props: { value: [model.tool], items: tools.map(({ value }) => ({ value })), orientation: "vertical" },
              onEmit: ({ value }) => ToolbarVerticalMessage.ToggledTool({ value }),
              view: (toggleGroup) =>
                toggleGroup.root(h.div.class("flex flex-col gap-0.5").attr("aria-label", "Tool")).children(
                  tools.map(({ icon: d, label, value }) =>
                    ToolbarButton(h, toolbar, { value, label, element: toggleGroup.item({ element: h.button, value }) }).children(icon(d))
                  )
                )
            }),
            ToolbarSeparator(h, toolbar),
            Button(h, {
              element: ToolbarButton(h, toolbar, { value: "zoom-in", label: "Zoom in" }),
              onPress: ToolbarVerticalMessage.PressedZoomIn()
            }).children(icon("M12 5v14M5 12h14")),
            Button(h, {
              element: ToolbarButton(h, toolbar, { value: "zoom-out", label: "Zoom out" }),
              onPress: ToolbarVerticalMessage.PressedZoomOut()
            }).children(icon("M5 12h14"))
          )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(`${model.tool} tool at ${model.zoom}%`)
    )
  }
})
