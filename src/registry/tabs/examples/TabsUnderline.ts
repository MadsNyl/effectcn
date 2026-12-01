import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Tabs } from "@effect/ui-kit"
import { Schema } from "effect"
import { TabsIndicator, TabsList, TabsPanel, TabsRoot, TabsTab } from "#ui/tabs"

const sections = [
  { value: "overview", label: "Overview", text: "Requests are up 12% this week, with a p95 latency of 182 ms." },
  { value: "analytics", label: "Analytics", text: "4,812 visitors from 63 countries. Most came from search." },
  { value: "reports", label: "Reports", text: "Three reports are scheduled. The next one goes out on Monday." },
  { value: "notifications", label: "Notifications", text: "You have no unread notifications." }
]

const TabsUnderlineMessage = UiSchema.TaggedEnum({ SelectedTab: { value: Schema.String } })

export const TabsUnderline = Html.component({
  name: "TabsUnderline",
  model: Schema.Struct({ tab: Schema.String }),
  message: TabsUnderlineMessage
}).make({
  init: () => ({ tab: "overview" }),
  update: {
    SelectedTab: ($, { value }) => $.evolve({ tab: value })
  },
  view: (h, model) =>
    Tabs(h, {
      props: { value: model.tab, tabs: sections.map(({ value }) => ({ value })) },
      onEmit: { Selected: ({ value }) => TabsUnderlineMessage.SelectedTab({ value }) },
      view: (tabs) =>
        TabsRoot(h, tabs, { class: "max-w-lg" }).children(
          TabsList(h, tabs).children(
            sections.map(({ label, value }) =>
              TabsTab(h, tabs, { value }).children(label)
            ),
            // Placed by the --active-tab-left and --active-tab-width variables the kit measures.
            TabsIndicator(h, tabs)
          ),
          sections.map(({ label, text, value }) =>
            TabsPanel(h, tabs, { value })?.children(
              h.h4.class("m-0 text-sm font-semibold").children(label),
              h.p.class("m-0 text-[13px] text-muted-foreground").children(text)
            )
          )
        )
    })
})
