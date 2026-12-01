import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Tooltip, TooltipSide } from "@effect/ui-kit"
import { Schema } from "effect"
import { buttonVariants } from "#ui/button"
import { TooltipArrow, TooltipPopup, TooltipPositioner } from "#ui/tooltip"

const TooltipSidesMessage = UiSchema.TaggedEnum({
  RequestedOpenTooltip: { side: TooltipSide },
  RequestedCloseTooltip: { side: TooltipSide }
})

const sides = ["left", "top", "bottom", "right"] as const

export const TooltipSides = Html.component({
  name: "TooltipSides",
  // One field for which tooltip is open closes the last one as the next one opens.
  model: Schema.Struct({ open: Schema.NullOr(TooltipSide) }),
  message: TooltipSidesMessage
}).make({
  init: () => ({ open: null }),
  update: {
    RequestedOpenTooltip: ($, { side }) => $.evolve({ open: side }),
    RequestedCloseTooltip: ($, { side }) => $.model.open === side ? $.evolve({ open: null }) : $.model
  },
  view: (h, model) =>
    h.div.class("flex flex-wrap items-center justify-center gap-2.5").children(
      ...sides.map((side) =>
        Tooltip(h, {
          key: side,
          props: { open: model.open === side, side, sideOffset: 8, delay: 200 },
          onEmit: {
            RequestedOpen: () => TooltipSidesMessage.RequestedOpenTooltip({ side }),
            RequestedClose: () => TooltipSidesMessage.RequestedCloseTooltip({ side })
          },
          view: (tooltip) =>
            h.div(
              tooltip.trigger(h.button.class(buttonVariants({ variant: "outline" }))).children(side),
              TooltipPositioner(h, tooltip).children(
                TooltipPopup(h, tooltip).children(
                  TooltipArrow(h, tooltip),
                  `On the ${tooltip.side}`
                )
              )
            )
        })
      )
    )
})
