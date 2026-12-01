import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Tooltip } from "@effect/ui-kit"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { TooltipArrow, TooltipPopup, TooltipPositioner } from "#ui/tooltip"

const TooltipDisabledButtonMessage = UiSchema.TaggedEnum({
  RequestedOpenTooltip: {},
  RequestedCloseTooltip: {},
  ToggledAgreement: { checked: Schema.Boolean },
  PressedPublish: {}
})

export const TooltipDisabledButton = Html.component({
  name: "TooltipDisabledButton",
  model: Schema.Struct({ open: Schema.Boolean, agreed: Schema.Boolean, published: Schema.Number }),
  message: TooltipDisabledButtonMessage
}).make({
  init: () => ({ open: false, agreed: false, published: 0 }),
  update: {
    RequestedOpenTooltip: ($) => $.evolve({ open: true }),
    RequestedCloseTooltip: ($) => $.evolve({ open: false }),
    ToggledAgreement: ($, { checked }) => $.evolve({ agreed: checked, open: false }),
    PressedPublish: ($) => $.evolve({ published: (published) => published + 1 })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-3.5").children(
      Tooltip(h, {
        // The tooltip explains the disabled state, so it describes the trigger for screen readers too.
        props: { open: model.open, sideOffset: 8, delay: 200, disabled: model.agreed, describesTrigger: true },
        onEmit: {
          RequestedOpen: () => TooltipDisabledButtonMessage.RequestedOpenTooltip(),
          RequestedClose: () => TooltipDisabledButtonMessage.RequestedCloseTooltip()
        },
        view: (tooltip) =>
          h.div(
            // A natively disabled button takes no hover or focus. focusableWhenDisabled keeps both.
            Button(h, {
              element: tooltip.trigger(h.button),
              props: { disabled: !model.agreed, focusableWhenDisabled: true },
              onPress: TooltipDisabledButtonMessage.PressedPublish()
            }).children("Publish"),
            TooltipPositioner(h, tooltip).children(
              TooltipPopup(h, tooltip).children(
                TooltipArrow(h, tooltip),
                "Accept the terms to publish"
              )
            )
          )
      }),
      h.label.class("flex items-center gap-2").children(
        h.input.class("size-3.5 accent-brand").attr("type", "checkbox").checked(model.agreed)
          .on("change", ({ checked }) => TooltipDisabledButtonMessage.ToggledAgreement({ checked })),
        h.span.class("text-[13px] font-medium").children("I accept the terms")
      ),
      h.p.class("m-0 text-xs text-muted-foreground tabular-nums").children(`Published ${model.published} times`)
    )
})
