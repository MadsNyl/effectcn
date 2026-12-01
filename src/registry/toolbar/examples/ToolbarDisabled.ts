import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Button, Toolbar } from "@effect/ui-kit"
import { Schema } from "effect"
import { ToolbarButton, ToolbarGroup, ToolbarRoot, ToolbarSeparator } from "#ui/toolbar"

const ToolbarDisabledMessage = UiSchema.TaggedEnum({
  PressedLock: {},
  PressedAction: { action: Schema.String }
})

const clipboard = [
  { value: "cut", label: "Cut" },
  { value: "copy", label: "Copy" },
  { value: "paste", label: "Paste" }
]

export const ToolbarDisabled = Html.component({
  name: "ToolbarDisabled",
  model: Schema.Struct({ locked: Schema.Boolean, last: Schema.NullOr(Schema.String) }),
  message: ToolbarDisabledMessage
}).make({
  init: () => ({ locked: true, last: null }),
  update: {
    PressedLock: ($) => $.evolve({ locked: (locked) => !locked }),
    PressedAction: ($, { action }) => $.evolve({ last: action })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-4").children(
      Toolbar(h, {
        props: {
          // A disabled group disables its items. They stay focusable unless an entry opts out.
          groups: [{ value: "clipboard", disabled: model.locked }],
          items: [
            { value: "lock" },
            ...clipboard.map(({ value }) => ({ value, group: "clipboard" })),
            { value: "delete", disabled: true, focusableWhenDisabled: false }
          ]
        },
        view: (toolbar) =>
          ToolbarRoot(h, toolbar, { label: "Clipboard" }).children(
            Button(h, {
              element: ToolbarButton(h, toolbar, { value: "lock", size: "text" }),
              onPress: ToolbarDisabledMessage.PressedLock()
            }).children(model.locked ? "Unlock" : "Lock"),
            ToolbarSeparator(h, toolbar),
            ToolbarGroup(h, toolbar, { value: "clipboard", label: "Clipboard" })
              .children(
                clipboard.map(({ label, value }) =>
                  Button(h, {
                    element: ToolbarButton(h, toolbar, { value, size: "text" }),
                    onPress: ToolbarDisabledMessage.PressedAction({ action: label })
                  }).children(label)
                )
              ),
            Button(h, {
              element: ToolbarButton(h, toolbar, { value: "delete", size: "text" }),
              onPress: ToolbarDisabledMessage.PressedAction({ action: "Delete" })
            }).children("Delete")
          )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(
        model.locked ? "Locked: the arrow keys still reach the clipboard buttons" : `Last action: ${model.last ?? "none"}`
      )
    )
})
