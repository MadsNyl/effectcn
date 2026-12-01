import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Popover, PopoverAlign, PopoverSide } from "@effect/ui-kit"
import { Schema } from "effect"
import { buttonVariants } from "#ui/button"
import { PopoverDescription, PopoverPopup, PopoverPositioner, PopoverTitle } from "#ui/popover"

const PopoverPlacementMessage = UiSchema.TaggedEnum({
  RequestedOpenPopover: { side: PopoverSide },
  RequestedClosePopover: {},
  PickedAlign: { align: PopoverAlign }
})

const sides = ["top", "right", "bottom", "left"] as const
const aligns = ["start", "center", "end"] as const

export const PopoverPlacement = Html.component({
  name: "PopoverPlacement",
  model: Schema.Struct({ open: Schema.NullOr(PopoverSide), align: PopoverAlign }),
  message: PopoverPlacementMessage
}).make({
  init: () => ({ open: null, align: "center" }),
  update: {
    RequestedOpenPopover: ($, { side }) => $.evolve({ open: side }),
    RequestedClosePopover: ($) => $.evolve({ open: null }),
    PickedAlign: ($, { align }) => $.evolve({ align })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-3.5").children(
      h.div.class("flex flex-wrap items-center justify-center gap-1")
        .attrs({ role: "group", "aria-label": "Alignment" })
        .children(
        ...aligns.map((align) =>
          h.button
            .class(buttonVariants({ size: "sm", variant: model.align === align ? "secondary" : "ghost" }))
            .attr("aria-pressed", model.align === align ? "true" : "false")
            .on("click", PopoverPlacementMessage.PickedAlign({ align }))
            .children(`align: ${align}`)
        )
      ),
      h.div.class("flex flex-wrap items-center justify-center gap-2.5").children(
        ...sides.map((side) =>
          Popover(h, {
            key: side,
            props: { open: model.open === side, side, align: model.align, sideOffset: 8 },
            onEmit: {
              RequestedOpen: () => PopoverPlacementMessage.RequestedOpenPopover({ side }),
              RequestedClose: () => PopoverPlacementMessage.RequestedClosePopover(),
              Settled: () => undefined
            },
            view: (popover) =>
              h.div(
                popover.trigger({ element: h.button.class(buttonVariants({ variant: "outline" })) }).children(side),
                popover.portal(h.div)?.children(
                  PopoverPositioner(h, popover).children(
                    PopoverPopup(h, popover, { size: "sm" }).children(
                      PopoverTitle(h, popover).children(`${popover.side}, ${popover.align}`),
                      // popover.side is where the popup ended up, after it flipped to fit.
                      PopoverDescription(h, popover).children(
                        popover.side === side ? "Placed where it was asked to be." : `Flipped from ${side} to fit.`
                      )
                    )
                  )
                )
              )
          })
        )
      )
    )
})
