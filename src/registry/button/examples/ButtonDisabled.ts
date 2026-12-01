import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Button } from "#ui/button"

const ButtonDisabledMessage = UiSchema.TaggedEnum({
  PressedButton: {},
  PressedToggleDisabled: {}
})

export const ButtonDisabled = Html.component({
  name: "ButtonDisabled",
  model: Schema.Struct({ disabled: Schema.Boolean, presses: Schema.Number }),
  message: ButtonDisabledMessage
}).make({
  init: () => ({ disabled: true, presses: 0 }),
  update: {
    PressedButton: ($) => $.evolve({ presses: (presses) => presses + 1 }),
    PressedToggleDisabled: ($) => $.evolve({ disabled: (disabled) => !disabled })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-4").children(
      h.div.class("flex flex-wrap items-center justify-center gap-2.5").children(
        Button(h, {
          props: { disabled: model.disabled },
          onPress: ButtonDisabledMessage.PressedButton()
        }).children("Disabled"),
        // Stays in the tab order with aria-disabled, and cancels its clicks.
        Button(h, {
          props: { disabled: model.disabled, focusableWhenDisabled: true },
          onPress: ButtonDisabledMessage.PressedButton()
        }).children("Focusable when disabled"),
        Button(h, {
          variant: "outline",
          props: { disabled: model.disabled },
          onPress: ButtonDisabledMessage.PressedButton()
        }).children("Outline")
      ),
      h.div.class("flex items-center gap-4").children(
        Button(h, { variant: "link", size: "sm", onPress: ButtonDisabledMessage.PressedToggleDisabled() })
          .children(model.disabled ? "Enable the buttons" : "Disable the buttons"),
        h.p.class("text-xs text-muted-foreground tabular-nums").children(`Pressed ${model.presses} times`)
      )
    )
})
