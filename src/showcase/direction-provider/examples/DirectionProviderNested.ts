import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { DirectionProvider, Tabs } from "@effect/ui-kit"
import { Schema } from "effect"
import { DirectionRegion } from "#ui/direction-provider"

const DirectionProviderNestedMessage = UiSchema.TaggedEnum({
  SelectedSection: { value: Schema.String },
  SelectedLanguage: { value: Schema.String }
})

const sections = [
  { value: "overview", label: "نظرة عامة" },
  { value: "install", label: "التثبيت" },
  { value: "usage", label: "الاستخدام" }
]

const languages = [
  { value: "pnpm", code: "pnpm add @effect/ui-kit" },
  { value: "npm", code: "npm install @effect/ui-kit" },
  { value: "bun", code: "bun add @effect/ui-kit" }
]

const tabsList = "flex gap-1 rounded-md bg-muted p-1"
const tab =
  "flex-1 rounded-sm px-3 py-1.5 text-[13px] font-medium text-muted-foreground transition-colors duration-150 " +
  "hover:text-foreground data-[active]:bg-background data-[active]:text-foreground data-[active]:shadow-sm"
const panel = "px-1 pt-4 text-[13px] text-muted-foreground"

export const DirectionProviderNested = Html.component({
  name: "DirectionProviderNested",
  model: Schema.Struct({ section: Schema.String, language: Schema.String }),
  message: DirectionProviderNestedMessage
}).make({
  init: () => ({ section: "install", language: "pnpm" }),
  update: {
    SelectedSection: ($, { value }) => $.evolve({ section: value }),
    SelectedLanguage: ($, { value }) => $.evolve({ language: value })
  },
  view: (h, model) =>
    DirectionProvider(h, {
      key: "page",
      props: { direction: "rtl" },
      view: (pageDirection) =>
        DirectionRegion(h, pageDirection, { class: "w-full max-w-sm rounded-lg border p-3" }).children(
          Tabs(h, {
            key: "sections",
            props: { value: model.section, tabs: sections.map(({ value }) => ({ value })) },
            onEmit: { Selected: ({ value }) => DirectionProviderNestedMessage.SelectedSection({ value }) },
            view: (tabs) =>
              tabs.root(h.div).children(
                tabs.list(h.div.class(tabsList)).children(
                  sections.map(({ label, value }) =>
                    tabs.tab({ element: h.button.class(tab), value }).children(label)
                  )
                ),
                tabs
                  .panel({ element: h.div.class(panel), value: "overview" })
                  ?.children("مكتبة مكوّنات بلا تنسيق."),
                tabs.panel({ element: h.div.class(panel), value: "install" })?.children(
                  h.p.children("الشيفرة تُكتب من اليسار إلى اليمين:"),
                  // A component reads the nearest provider, so this region is
                  // left-to-right inside the right-to-left page.
                  DirectionProvider(h, {
                    key: "code",
                    props: { direction: "ltr" },
                    view: (codeDirection) =>
                      DirectionRegion(h, codeDirection, { class: "mt-3 rounded-md border bg-background p-2" }).children(
                        Tabs(h, {
                          key: "languages",
                          props: { value: model.language, tabs: languages.map(({ value }) => ({ value })) },
                          onEmit: {
                            Selected: ({ value }) => DirectionProviderNestedMessage.SelectedLanguage({ value })
                          },
                          view: (codeTabs) =>
                            codeTabs.root(h.div).children(
                              codeTabs.list(h.div.class(tabsList)).children(
                                languages.map(({ value }) =>
                                  codeTabs
                                    .tab({ element: h.button.class(tab), value })
                                    .children(value)
                                )
                              ),
                              languages.map(({ code, value }) =>
                                codeTabs
                                  .panel({ element: h.pre.class("px-1 pt-3 pb-1 font-mono text-xs text-foreground"), value })
                                  ?.children(code)
                              )
                            )
                        })
                      )
                  })
                ),
                tabs
                  .panel({ element: h.div.class(panel), value: "usage" })
                  ?.children("استورد المكوّن وارسم أجزاءه.")
              )
          })
        )
    })
})
