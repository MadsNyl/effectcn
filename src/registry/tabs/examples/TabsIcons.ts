import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Tabs } from "@effect/ui-kit"
import { Schema } from "effect"
import { TabsIndicator, TabsList, TabsPanel, TabsRoot, TabsTab } from "#ui/tabs"

const views = [
  {
    value: "preview",
    label: "Preview",
    icon: "M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zm10 3a3 3 0 100-6 3 3 0 000 6z",
    text: "The page as your visitors see it.",
    disabled: false
  },
  {
    value: "code",
    label: "Code",
    icon: "M16 18l6-6-6-6M8 6l-6 6 6 6",
    text: "The source, ready to copy.",
    disabled: false
  },
  {
    value: "history",
    label: "History",
    icon: "M3 12a9 9 0 109-9 9.7 9.7 0 00-6.7 2.8L3 8M3 3v5h5M12 7v5l4 2",
    text: "Every published version, newest first.",
    disabled: false
  },
  {
    value: "insights",
    label: "Insights",
    icon: "M3 3v18h18M7 16l4-5 4 3 5-7",
    text: "Insights come with the Pro plan.",
    disabled: true
  }
]

const TabsIconsMessage = UiSchema.TaggedEnum({ SelectedView: { value: Schema.String } })

const icon = <M>(h: Html.H<M>, path: string) =>
  h.el("svg")
    .attrs({
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": "2",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true"
    })
    .children(h.el("path").attr("d", path))

export const TabsIcons = Html.component({
  name: "TabsIcons",
  model: Schema.Struct({ view: Schema.String }),
  message: TabsIconsMessage
}).make({
  init: () => ({ view: "preview" }),
  update: {
    SelectedView: ($, { value }) => $.evolve({ view: value })
  },
  view: (h, model) =>
    // A disabled tab keeps its place in the arrow keys' order, so a screen reader finds it, and never activates.
    Tabs(h, {
      props: { value: model.view, tabs: views.map(({ disabled, value }) => ({ value, disabled })) },
      onEmit: { Selected: ({ value }) => TabsIconsMessage.SelectedView({ value }) },
      view: (tabs) =>
        TabsRoot(h, tabs, { class: "max-w-lg" }).children(
          TabsList(h, tabs, { variant: "segmented" }).children(
            TabsIndicator(h, tabs),
            views.map(({ icon: path, label, value }) =>
              TabsTab(h, tabs, { value }).children(icon(h, path), label)
            )
          ),
          views.map(({ text, value }) =>
            TabsPanel(h, tabs, { value })?.children(
              h.p.class("m-0 text-[13px] text-muted-foreground").children(text)
            )
          )
        )
    })
})
