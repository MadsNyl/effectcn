import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Tooltip } from "@effect/ui-kit"
import { Schema } from "effect"
import { buttonVariants } from "#ui/button"
import { TooltipArrow, TooltipPopup, TooltipPositioner } from "#ui/tooltip"

const TooltipBasicMessage = UiSchema.TaggedEnum({
  RequestedOpenTooltip: {},
  RequestedCloseTooltip: {}
})

export const TooltipBasic = Html.component({
  name: "TooltipBasic",
  model: Schema.Struct({ open: Schema.Boolean }),
  message: TooltipBasicMessage
}).make({
  init: () => ({ open: false }),
  update: {
    RequestedOpenTooltip: ($) => $.evolve({ open: true }),
    RequestedCloseTooltip: ($) => $.evolve({ open: false })
  },
  view: (h, model) =>
    Tooltip(h, {
      props: { open: model.open, sideOffset: 8 },
      onEmit: {
        RequestedOpen: () => TooltipBasicMessage.RequestedOpenTooltip(),
        RequestedClose: () => TooltipBasicMessage.RequestedCloseTooltip()
      },
      view: (tooltip) =>
        h.div(
          tooltip.trigger(h.button.class(buttonVariants({ variant: "outline" }))).children("Hover me"),
          TooltipPositioner(h, tooltip).children(
            TooltipPopup(h, tooltip).children(
              TooltipArrow(h, tooltip),
              "Add to library"
            )
          )
        )
    })
})
