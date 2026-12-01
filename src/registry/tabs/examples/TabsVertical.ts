import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Tabs } from "@effect/ui-kit"
import { Schema } from "effect"
import { TabsIndicator, TabsList, TabsPanel, TabsRoot, TabsTab } from "#ui/tabs"

const settings = [
  { value: "general", label: "General", text: "The workspace name, its URL and its default language." },
  { value: "members", label: "Members", text: "Invite people, change their roles or remove them." },
  { value: "billing", label: "Billing", text: "Your plan, payment method and past invoices." },
  { value: "integrations", label: "Integrations", text: "Connect the tools your team already uses." },
  { value: "advanced", label: "Advanced", text: "Export your data or delete the workspace." }
]

const TabsVerticalMessage = UiSchema.TaggedEnum({ SelectedSetting: { value: Schema.String } })

export const TabsVertical = Html.component({
  name: "TabsVertical",
  model: Schema.Struct({ setting: Schema.String }),
  message: TabsVerticalMessage
}).make({
  init: () => ({ setting: "general" }),
  update: {
    SelectedSetting: ($, { value }) => $.evolve({ setting: value })
  },
  view: (h, model) =>
    // Up and Down move between the tabs, and with `activateOnFocus` the arrow keys also switch panel.
    Tabs(h, {
      props: {
        value: model.setting,
        tabs: settings.map(({ value }) => ({ value })),
        orientation: "vertical",
        activateOnFocus: true
      },
      onEmit: { Selected: ({ value }) => TabsVerticalMessage.SelectedSetting({ value }) },
      view: (tabs) =>
        TabsRoot(h, tabs, { class: "max-w-lg" }).children(
          TabsList(h, tabs).children(
            settings.map(({ label, value }) =>
              TabsTab(h, tabs, { value }).children(label)
            ),
            TabsIndicator(h, tabs)
          ),
          settings.map(({ label, text, value }) =>
            TabsPanel(h, tabs, { value })?.children(
              h.h4.class("m-0 text-sm font-semibold").children(label),
              h.p.class("m-0 text-[13px] text-muted-foreground").children(text)
            )
          )
        )
    })
})
