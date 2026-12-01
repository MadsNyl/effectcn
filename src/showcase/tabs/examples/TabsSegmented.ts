import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Tabs } from "@effect/ui-kit"
import { Schema } from "effect"
import { TabsIndicator, TabsList, TabsPanel, TabsRoot, TabsTab } from "#ui/tabs"

const plans = [
  { value: "monthly", label: "Monthly", price: "$12", note: "per seat, billed every month" },
  { value: "yearly", label: "Yearly", price: "$10", note: "per seat, billed once a year" },
  { value: "lifetime", label: "Lifetime", price: "$290", note: "per seat, paid once" }
]

const TabsSegmentedMessage = UiSchema.TaggedEnum({ SelectedPlan: { value: Schema.String } })

export const TabsSegmented = Html.component({
  name: "TabsSegmented",
  model: Schema.Struct({ plan: Schema.String }),
  message: TabsSegmentedMessage
}).make({
  init: () => ({ plan: "monthly" }),
  update: {
    SelectedPlan: ($, { value }) => $.evolve({ plan: value })
  },
  view: (h, model) =>
    Tabs(h, {
      props: { value: model.plan, tabs: plans.map(({ value }) => ({ value })) },
      onEmit: { Selected: ({ value }) => TabsSegmentedMessage.SelectedPlan({ value }) },
      view: (tabs) =>
        TabsRoot(h, tabs, { class: "w-auto items-center" }).children(
          TabsList(h, tabs, { variant: "segmented" }).children(
            TabsIndicator(h, tabs),
            plans.map(({ label, value }) => TabsTab(h, tabs, { value }).children(label))
          ),
          plans.map(({ note, price, value }) =>
            TabsPanel(h, tabs, { value })?.children(
              h.p.class("m-0 text-3xl font-semibold tabular-nums").children(price),
              h.p.class("m-0 text-[13px] text-muted-foreground").children(note)
            )
          )
        )
    })
})
