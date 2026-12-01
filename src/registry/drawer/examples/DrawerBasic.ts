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

const DrawerBasicMessage = UiSchema.TaggedEnum({
  RequestedOpenDrawer: {},
  RequestedCloseDrawer: {},
  ClickedDecrease: {},
  ClickedIncrease: {}
})

export const DrawerBasic = Html.component({
  name: "DrawerBasic",
  model: Schema.Struct({ open: Schema.Boolean, goal: Schema.Number }),
  message: DrawerBasicMessage
}).make({
  init: () => ({ open: false, goal: 350 }),
  update: {
    RequestedOpenDrawer: ($) => $.evolve({ open: true }),
    RequestedCloseDrawer: ($) => $.evolve({ open: false }),
    ClickedDecrease: ($) => $.evolve({ goal: (goal) => Math.max(200, goal - 10) }),
    ClickedIncrease: ($) => $.evolve({ goal: (goal) => Math.min(500, goal + 10) })
  },
  view: (h, model) =>
    Drawer(h, {
      props: { open: model.open },
      onEmit: {
        RequestedOpen: () => DrawerBasicMessage.RequestedOpenDrawer(),
        RequestedClose: () => DrawerBasicMessage.RequestedCloseDrawer(),
        Settled: () => undefined,
        Snapped: () => undefined
      },
      view: (drawer) =>
        h.div.class("flex flex-col items-center gap-3.5").children(
          drawer.trigger(h.button.class(buttonVariants({ variant: "outline" }))).children("Open drawer"),
          h.p.class("m-0 text-xs text-muted-foreground tabular-nums").children(`Goal: ${model.goal} kcal a day`),
          drawer.portal(h.div)?.children(
            DrawerBackdrop(h, drawer),
            DrawerViewport(h, drawer).children(
              DrawerPopup(h, drawer).children(
                DrawerHandle(h),
                DrawerContent(h).children(
                  DrawerHeader(h).children(
                    DrawerTitle(h, drawer).children("Move goal"),
                    DrawerDescription(h, drawer).children(
                      "Set your daily activity goal. Swipe down to dismiss."
                    )
                  ),
                  h.div.class("flex items-center justify-center gap-6 py-2").children(
                    h.button.class(buttonVariants({ variant: "outline", size: "icon" })).attrs({ "aria-label": "Decrease" })
                      .disabled(model.goal <= 200)
                      .on("click", DrawerBasicMessage.ClickedDecrease())
                      .children("−"),
                    h.div.class("flex w-28 flex-col items-center").children(
                      h.strong.class("text-5xl leading-none font-semibold tracking-tighter tabular-nums").children(
                        String(model.goal)
                      ),
                      h.span.class("mt-1 text-xs text-muted-foreground uppercase").children("kcal / day")
                    ),
                    h.button.class(buttonVariants({ variant: "outline", size: "icon" })).attrs({ "aria-label": "Increase" })
                      .disabled(model.goal >= 500)
                      .on("click", DrawerBasicMessage.ClickedIncrease())
                      .children("+")
                  ),
                  DrawerFooter(h).children(
                    drawer.close(h.button.class(buttonVariants())).children("Done")
                  )
                )
              )
            )
          )
        )
    })
})
