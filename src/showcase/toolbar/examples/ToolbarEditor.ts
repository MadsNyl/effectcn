import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Button, ToggleGroup, Toolbar } from "@effect/ui-kit"
import { Schema } from "effect"
import { ToolbarButton, ToolbarRoot, ToolbarSeparator } from "#ui/toolbar"

const ToolbarEditorMessage = UiSchema.TaggedEnum({
  ToggledMarks: { value: Schema.Array(Schema.String) },
  ToggledAlign: { value: Schema.Array(Schema.String) },
  PressedUndo: {},
  PressedRedo: {}
})

const marks = [
  { value: "bold", label: "Bold", glyph: "B" },
  { value: "italic", label: "Italic", glyph: "I" },
  { value: "underline", label: "Underline", glyph: "U" }
]

const alignments = [
  { value: "left", label: "Align left", icon: "M4 6h16M4 12h10M4 18h13" },
  { value: "center", label: "Align center", icon: "M4 6h16M7 12h10M5 18h14" },
  { value: "right", label: "Align right", icon: "M4 6h16M10 12h10M7 18h13" }
]

const items = [...marks, ...alignments, { value: "undo" }, { value: "redo" }].map(({ value }) => ({ value }))

export const ToolbarEditor = Html.component({
  name: "ToolbarEditor",
  model: Schema.Struct({
    marks: Schema.Array(Schema.String),
    align: Schema.String,
    edits: Schema.Number
  }),
  message: ToolbarEditorMessage
}).make({
  init: () => ({ marks: ["bold"], align: "left", edits: 3 }),
  update: {
    ToggledMarks: ($, { value }) => $.evolve({ marks: value, edits: (edits) => edits + 1 }),
    // One alignment always stays pressed.
    ToggledAlign: ($, { value }) => value[0] === undefined ? $.model : $.evolve({ align: value[0] }),
    PressedUndo: ($) => $.evolve({ edits: (edits) => Math.max(0, edits - 1) }),
    PressedRedo: ($) => $.evolve({ edits: (edits) => edits + 1 })
  },
  view: (h, model) => {
    const icon = (d: string) =>
      h.el("svg")
        .attrs({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "aria-hidden": "true" })
        .children(h.el("path").attrs({ d, "stroke-linecap": "round", "stroke-linejoin": "round" }))
    return h.div.class("flex flex-col items-center gap-4").children(
      Toolbar(h, {
        props: { items },
        view: (toolbar) =>
          ToolbarRoot(h, toolbar, { label: "Formatting" }).children(
            ToggleGroup(h, {
              key: "marks",
              props: { value: model.marks, items: marks.map(({ value }) => ({ value })), multiple: true },
              onEmit: ({ value }) => ToolbarEditorMessage.ToggledMarks({ value }),
              view: (toggleGroup) =>
                toggleGroup.root(h.div.class("flex items-center gap-0.5").attr("aria-label", "Text style")).children(
                  marks.map(({ glyph, label, value }) =>
                    // Stack the toolbar's button on the toggle group's item, with one value.
                    ToolbarButton(h, toolbar, {
                      value,
                      label,
                      class: "font-serif text-[15px]",
                      element: toggleGroup.item({ element: h.button, value })
                    }).children(glyph)
                  )
                )
            }),
            ToolbarSeparator(h, toolbar),
            ToggleGroup(h, {
              key: "align",
              props: { value: [model.align], items: alignments.map(({ value }) => ({ value })) },
              onEmit: ({ value }) => ToolbarEditorMessage.ToggledAlign({ value }),
              view: (toggleGroup) =>
                toggleGroup.root(h.div.class("flex items-center gap-0.5").attr("aria-label", "Alignment")).children(
                  alignments.map(({ icon: d, label, value }) =>
                    ToolbarButton(h, toolbar, { value, label, element: toggleGroup.item({ element: h.button, value }) }).children(icon(d))
                  )
                )
            }),
            ToolbarSeparator(h, toolbar),
            Button(h, {
              element: ToolbarButton(h, toolbar, { value: "undo", label: "Undo" }),
              onPress: ToolbarEditorMessage.PressedUndo()
            }).children(icon("M9 14 4 9l5-5M4 9h10a6 6 0 0 1 0 12h-3")),
            Button(h, {
              element: ToolbarButton(h, toolbar, { value: "redo", label: "Redo" }),
              onPress: ToolbarEditorMessage.PressedRedo()
            }).children(icon("m15 14 5-5-5-5M20 9H10a6 6 0 0 0 0 12h3"))
          )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(
        `${model.marks.length === 0 ? "Plain" : model.marks.join(" + ")}, aligned ${model.align}, ${model.edits} edits`
      )
    )
  }
})
