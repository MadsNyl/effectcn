import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Drawer } from "@effect/ui-kit"
import { Schema } from "effect"
import { buttonVariants } from "#ui/button"
import {
  DrawerBackdrop,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHandle,
  DrawerHeader,
  DrawerPopup,
  DrawerTitle,
  DrawerViewport
} from "#ui/drawer"

const DrawerNestedMessage = UiSchema.TaggedEnum({
  RequestedOpenCart: {},
  RequestedCloseCart: {},
  RequestedOpenPayment: {},
  RequestedClosePayment: {},
  ClickedPay: {}
})

export const DrawerNested = Html.component({
  name: "DrawerNested",
  model: Schema.Struct({ cart: Schema.Boolean, payment: Schema.Boolean, paid: Schema.Boolean }),
  message: DrawerNestedMessage
}).make({
  init: () => ({ cart: false, payment: false, paid: false }),
  update: {
    RequestedOpenCart: ($) => $.evolve({ cart: true, paid: false }),
    RequestedCloseCart: ($) => $.evolve({ cart: false, payment: false }),
    RequestedOpenPayment: ($) => $.evolve({ payment: true }),
    RequestedClosePayment: ($) => $.evolve({ payment: false }),
    ClickedPay: ($) => $.evolve({ cart: false, payment: false, paid: true })
  },
  view: (h, model) =>
    Drawer(h, {
      key: "cart",
      props: { open: model.cart },
      onEmit: {
        RequestedOpen: () => DrawerNestedMessage.RequestedOpenCart(),
        RequestedClose: () => DrawerNestedMessage.RequestedCloseCart(),
        Settled: () => undefined,
        Snapped: () => undefined
      },
      view: (outerDrawer) =>
        h.div.class("flex flex-col items-center gap-3.5").children(
          outerDrawer.trigger(h.button.class(buttonVariants({ variant: "outline" }))).children("View cart"),
          h.p.class("m-0 text-xs text-muted-foreground tabular-nums").children(model.paid ? "Paid. Thanks!" : "2 items in the cart"),
          outerDrawer.portal(h.div)?.children(
            DrawerBackdrop(h, outerDrawer),
            DrawerViewport(h, outerDrawer).children(
              DrawerPopup(h, outerDrawer).children(
                DrawerHandle(h),
                DrawerContent(h).children(
                  DrawerHeader(h).children(
                    DrawerTitle(h, outerDrawer).children("Your cart"),
                    DrawerDescription(h, outerDrawer).children(
                      "Mechanical keyboard, wrist rest · 1 490 kr"
                    )
                  ),
                  DrawerFooter(h).children(
                    // Drawn inside the cart's popup, so it is nested: the cart steps back
                    // by --nested-drawers and stops swiping while this one is open.
                    Drawer(h, {
                      key: "payment",
                      props: { open: model.payment },
                      onEmit: {
                        RequestedOpen: () => DrawerNestedMessage.RequestedOpenPayment(),
                        RequestedClose: () => DrawerNestedMessage.RequestedClosePayment(),
                        Settled: () => undefined,
                        Snapped: () => undefined
                      },
                      view: (innerDrawer) =>
                        h.div(
                          innerDrawer.trigger(h.button.class(buttonVariants())).children("Check out"),
                          innerDrawer.portal(h.div)?.children(
                            DrawerViewport(h, innerDrawer).children(
                              DrawerPopup(h, innerDrawer).children(
                                DrawerHandle(h),
                                DrawerContent(h).children(
                                  DrawerHeader(h).children(
                                    DrawerTitle(h, innerDrawer).children("Pay 1 490 kr"),
                                    DrawerDescription(h, innerDrawer).children(
                                      "Visa ending in 4242. Swipe down to go back to the cart."
                                    )
                                  ),
                                  DrawerFooter(h).children(
                                    innerDrawer.close(h.button.class(buttonVariants({ variant: "outline" })))
                                      .children("Back"),
                                    h.button.class(buttonVariants())
                                      .on("click", DrawerNestedMessage.ClickedPay())
                                      .children("Pay now")
                                  )
                                )
                              )
                            )
                          )
                        )
                    }),
                    outerDrawer.close(h.button.class(buttonVariants({ variant: "outline" }))).children(
                      "Keep shopping"
                    )
                  )
                )
              )
            )
          )
        )
    })
})
