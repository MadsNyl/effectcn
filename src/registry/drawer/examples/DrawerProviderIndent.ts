import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Drawer, DrawerProvider } from "@effect/ui-kit"
import { Schema } from "effect"
import { buttonVariants } from "#ui/button"
import {
  DrawerBackdrop,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHandle,
  DrawerHeader,
  DrawerIndent,
  DrawerIndentBackground,
  DrawerPopup,
  DrawerTitle,
  DrawerViewport
} from "#ui/drawer"

const DrawerProviderIndentMessage = UiSchema.TaggedEnum({
  RequestedOpenDrawer: {},
  RequestedCloseDrawer: {}
})

export const DrawerProviderIndent = Html.component({
  name: "DrawerProviderIndent",
  model: Schema.Struct({ open: Schema.Boolean }),
  message: DrawerProviderIndentMessage
}).make({
  init: () => ({ open: false }),
  update: {
    RequestedOpenDrawer: ($) => $.evolve({ open: true }),
    RequestedCloseDrawer: ($) => $.evolve({ open: false })
  },
  view: (h, model) =>
    DrawerProvider(h, {
      props: {},
      view: (drawerProvider) =>
        Drawer(h, {
          // In place and non-modal, the drawer slides in from the edge of the frame,
          // which stands in for a phone's screen. In an app, the provider goes around
          // the whole page and the drawer stays in the top layer.
          props: { open: model.open, topLayer: false, modal: false },
          onEmit: {
            RequestedOpen: () => DrawerProviderIndentMessage.RequestedOpenDrawer(),
            RequestedClose: () => DrawerProviderIndentMessage.RequestedCloseDrawer(),
            Settled: () => undefined,
            Snapped: () => undefined
          },
          view: (drawer) =>
            h.div.class("relative h-80 w-64 overflow-hidden rounded-xl border bg-background shadow-sm").children(
              DrawerIndentBackground(h, drawerProvider),
              // The indent scales back while a drawer is open, and follows a swipe.
              DrawerIndent(h, drawerProvider, { class: "flex flex-col items-start gap-2 border-b p-5" }).children(
                h.strong.class("text-[16px]").children("Inbox"),
                h.p.class("m-0 text-xs text-muted-foreground tabular-nums").children("3 unread conversations"),
                drawer.trigger(h.button.class(buttonVariants({ variant: "outline" }))).children("Compose")
              ),
              drawer.portal(h.div)?.children(
                DrawerBackdrop(h, drawer, { contained: true }),
                DrawerViewport(h, drawer, { contained: true }).children(
                  DrawerPopup(h, drawer).children(
                    DrawerHandle(h),
                    DrawerContent(h).children(
                      DrawerHeader(h).children(
                        DrawerTitle(h, drawer).children("New message"),
                        DrawerDescription(h, drawer).children(
                          "The page behind steps back, as under a native sheet."
                        )
                      ),
                      DrawerFooter(h).children(
                        drawer.close(h.button.class(buttonVariants())).children("Send")
                      )
                    )
                  )
                )
              )
            )
        })
    })
})
