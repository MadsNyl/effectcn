import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Popover } from "@effect/ui-kit"
import { Schema } from "effect"
import { buttonVariants } from "#ui/button"
import { PopoverDescription, PopoverFooter, PopoverPopup, PopoverPositioner, PopoverTitle } from "#ui/popover"

const PopoverHoverMessage = UiSchema.TaggedEnum({
  RequestedOpenPopover: {},
  RequestedClosePopover: {}
})

export const PopoverHover = Html.component({
  name: "PopoverHover",
  model: Schema.Struct({ open: Schema.Boolean }),
  message: PopoverHoverMessage
}).make({
  init: () => ({ open: false }),
  update: {
    RequestedOpenPopover: ($) => $.evolve({ open: true }),
    RequestedClosePopover: ($) => $.evolve({ open: false })
  },
  view: (h, model) =>
    Popover(h, {
      props: { open: model.open, sideOffset: 8, side: "top" },
      onEmit: {
        RequestedOpen: () => PopoverHoverMessage.RequestedOpenPopover(),
        RequestedClose: () => PopoverHoverMessage.RequestedClosePopover(),
        Settled: () => undefined
      },
      view: (popover) =>
        h.div(
          // Opened by hover it takes no focus. A press within half a second keeps it open like a pressed one.
          popover.trigger({
            element: h.button.class(buttonVariants({ variant: "outline" })),
            openOnHover: true,
            delay: 150,
            closeDelay: 200
          }).children("Build #2841"),
          popover.portal(h.div)?.children(
            PopoverPositioner(h, popover).children(
              PopoverPopup(h, popover).children(
                PopoverTitle(h, popover).children("Build #2841 passed"),
                PopoverDescription(h, popover).children(
                  "main · 3 min 12 s · 418 tests. Opened by ",
                  h.strong(popover.openReason === "trigger-hover" ? "hover" : "a press"),
                  "."
                ),
                PopoverFooter(h).children(
                  h.a.class(buttonVariants({ variant: "outline", size: "sm" })).attrs({ href: "#hover" })
                    .children("View logs")
                )
              )
            )
          )
        )
    })
})
