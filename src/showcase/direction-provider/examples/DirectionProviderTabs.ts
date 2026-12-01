import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { DirectionProvider, DirectionProviderDirection, Tabs } from "@effect/ui-kit"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { DirectionRegion } from "#ui/direction-provider"

const DirectionProviderTabsMessage = UiSchema.TaggedEnum({
  PressedDirection: { direction: DirectionProviderDirection },
  SelectedTab: { value: Schema.String }
})

const labels = {
  ltr: { account: "Account", password: "Password", billing: "Billing" },
  rtl: { account: "الحساب", password: "كلمة المرور", billing: "الفوترة" }
} as const

const sections = ["account", "password", "billing"] as const

const tabsList = "flex gap-1 rounded-md bg-muted p-1"
const tab =
  "flex-1 rounded-sm px-3 py-1.5 text-[13px] font-medium text-muted-foreground transition-colors duration-150 " +
  "hover:text-foreground data-[active]:bg-background data-[active]:text-foreground data-[active]:shadow-sm"
const panel = "px-1 pt-4 text-[13px] text-muted-foreground"

export const DirectionProviderTabs = Html.component({
  name: "DirectionProviderTabs",
  model: Schema.Struct({ direction: DirectionProviderDirection, tab: Schema.String }),
  message: DirectionProviderTabsMessage
}).make({
  init: () => ({ direction: "rtl", tab: "account" }),
  update: {
    PressedDirection: ($, { direction }) => $.evolve({ direction }),
    SelectedTab: ($, { value }) => $.evolve({ tab: value })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-sm flex-col gap-4").children(
      h.div.class("flex items-center gap-1").attrs({ role: "group", "aria-label": "Direction" }).children(
        DirectionProviderDirection.literals.map((direction) =>
          Button(h, {
            variant: direction === model.direction ? "secondary" : "ghost",
            size: "sm",
            onPress: DirectionProviderTabsMessage.PressedDirection({ direction })
          })
            .attr("aria-pressed", direction === model.direction ? "true" : "false")
            .children(direction === "ltr" ? "Left to right" : "Right to left")
        )
      ),
      // The provider writes no attribute. The region sets `dir` for the
      // layout, and the provider tells the tabs which way the arrow keys go.
      DirectionProvider(h, {
        props: { direction: model.direction },
        view: (directionProvider) =>
          DirectionRegion(h, directionProvider, { class: "rounded-lg border p-3" }).children(
            Tabs(h, {
              props: { value: model.tab, tabs: sections.map((value) => ({ value })) },
              onEmit: { Selected: ({ value }) => DirectionProviderTabsMessage.SelectedTab({ value }) },
              view: (tabs) =>
                tabs.root(h.div).children(
                  tabs.list(h.div.class(tabsList)).children(
                    sections.map((value) =>
                      tabs
                        .tab({ element: h.button.class(tab), value })
                        .children(labels[directionProvider.direction][value])
                    )
                  ),
                  sections.map((value) =>
                    tabs
                      .panel({ element: h.div.class(panel), value })
                      ?.children(
                        directionProvider.direction === "rtl"
                          ? "السهم الأيسر ينتقل إلى التبويب التالي."
                          : "Arrow Right moves to the next tab."
                      )
                  )
                )
            })
          )
      }),
      h.p.class("text-xs text-muted-foreground").children("Focus a tab and press the arrow keys: Left and Right swap with the direction.")
    )
})
