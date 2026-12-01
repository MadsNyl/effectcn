import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Drawer, DrawerSwipeDirection } from "@effect/ui-kit"
import { Schema } from "effect"
import { buttonVariants } from "#ui/button"
import {
  DrawerBackdrop,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerPopup,
  DrawerTitle,
  DrawerViewport
} from "#ui/drawer"

const DrawerSidesMessage = UiSchema.TaggedEnum({
  RequestedOpenDrawer: { direction: DrawerSwipeDirection },
  RequestedCloseDrawer: {}
})

const sides = [
  { direction: "up", label: "Top" },
  { direction: "right", label: "Right" },
  { direction: "down", label: "Bottom" },
  { direction: "left", label: "Left" }
] as const

export const DrawerSides = Html.component({
  name: "DrawerSides",
  model: Schema.Struct({ open: Schema.NullOr(DrawerSwipeDirection) }),
  message: DrawerSidesMessage
}).make({
  init: () => ({ open: null }),
  update: {
    RequestedOpenDrawer: ($, { direction }) => $.evolve({ open: direction }),
    RequestedCloseDrawer: ($) => $.evolve({ open: null })
  },
  view: (h, model) =>
    h.div.class("flex flex-wrap items-center justify-center gap-2.5").children(
      // swipeDirection is the edge the drawer sits on and the way a swipe dismisses it.
      ...sides.map(({ direction, label }) =>
        Drawer(h, {
          key: direction,
          props: { open: model.open === direction, swipeDirection: direction },
          onEmit: {
            RequestedOpen: () => DrawerSidesMessage.RequestedOpenDrawer({ direction }),
            RequestedClose: () => DrawerSidesMessage.RequestedCloseDrawer(),
            Settled: () => undefined,
            Snapped: () => undefined
          },
          view: (drawer) =>
            h.div(
              drawer.trigger(h.button.class(buttonVariants({ variant: "outline" }))).children(label),
              drawer.portal(h.div)?.children(
                DrawerBackdrop(h, drawer),
                DrawerViewport(h, drawer).children(
                  DrawerPopup(h, drawer).children(
                    DrawerContent(h).children(
                      DrawerHeader(h).children(
                        DrawerTitle(h, drawer).children(`${label} drawer`),
                        DrawerDescription(h, drawer).children(
                          `Swipe ${direction} to dismiss it, or press Escape.`
                        )
                      ),
                      DrawerFooter(h).children(
                        drawer.close(h.button.class(buttonVariants({ variant: "outline" }))).children("Close")
                      )
                    )
                  )
                )
              )
            )
        })
      )
    )
})
