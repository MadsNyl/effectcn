import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Menu, Menubar } from "@effect/ui-kit"
import { Schema } from "effect"
import { MenuCheckboxItem, MenuPopup, MenuPositioner, MenuRadioGroup, MenuRadioItem, MenuShortcut } from "#ui/menu"
import { MenubarRoot, MenubarTrigger } from "#ui/menubar"

const MenubarCheckableMessage = UiSchema.TaggedEnum({
  RequestedOpenMenu: { menu: Schema.String },
  RequestedCloseMenu: { menu: Schema.String },
  ToggledPanel: { value: Schema.String, checked: Schema.Boolean },
  PickedTheme: { value: Schema.String }
})

const panels = [
  { value: "sidebar", label: "Sidebar", shortcut: "⌘B" },
  { value: "terminal", label: "Terminal", shortcut: "⌃`" },
  { value: "minimap", label: "Minimap" }
]

const themes = [
  { value: "light", label: "Light" },
  { value: "dark", label: "Dark" },
  { value: "system", label: "Match system" }
]

export const MenubarCheckable = Html.component({
  name: "MenubarCheckable",
  model: Schema.Struct({
    open: Schema.NullOr(Schema.String),
    panels: Schema.Array(Schema.String),
    theme: Schema.String
  }),
  message: MenubarCheckableMessage
}).make({
  init: () => ({ open: null, panels: ["sidebar"], theme: "system" }),
  update: {
    RequestedOpenMenu: ($, { menu }) => $.evolve({ open: menu }),
    RequestedCloseMenu: ($, { menu }) => $.model.open === menu ? $.evolve({ open: null }) : $.model,
    ToggledPanel: ($, { checked, value }) =>
      $.evolve({ panels: (panels) => checked ? [...panels, value] : panels.filter((panel) => panel !== value) }),
    PickedTheme: ($, { value }) => $.evolve({ theme: value })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-4").children(
      Menubar(h, {
        props: {},
        view: (menubar) =>
          MenubarRoot(h, menubar, { label: "Appearance" }).children(
            Menu(h, {
              key: "view",
              props: { open: model.open === "view", items: panels.map((panel) => ({ ...panel, checked: model.panels.includes(panel.value) })), sideOffset: 6 },
              onEmit: {
                RequestedOpen: () => MenubarCheckableMessage.RequestedOpenMenu({ menu: "view" }),
                RequestedClose: () => MenubarCheckableMessage.RequestedCloseMenu({ menu: "view" }),
                Picked: ({ checked, value }) => MenubarCheckableMessage.ToggledPanel({ value, checked: checked === true }),
                Highlighted: () => undefined,
                RequestedQuery: () => undefined,
                Settled: () => undefined
              },
              view: (menu) =>
                h.div.children(
                  MenubarTrigger(h, menu).children("View"),
                  MenuPositioner(h, menu).children(
                    MenuPopup(h, menu).children(
                      panels.map(({ label, shortcut, value }) =>
                        MenuCheckboxItem(h, menu, { value }).children(label, shortcut === undefined ? undefined : MenuShortcut(h).children(shortcut))
                      )
                    )
                  )
                )
            }),
            Menu(h, {
              key: "theme",
              props: { open: model.open === "theme", items: themes.map((theme) => ({ ...theme, checked: theme.value === model.theme })), sideOffset: 6 },
              onEmit: {
                RequestedOpen: () => MenubarCheckableMessage.RequestedOpenMenu({ menu: "theme" }),
                RequestedClose: () => MenubarCheckableMessage.RequestedCloseMenu({ menu: "theme" }),
                Picked: ({ value }) => MenubarCheckableMessage.PickedTheme({ value }),
                Highlighted: () => undefined,
                RequestedQuery: () => undefined,
                Settled: () => undefined
              },
              view: (menu) =>
                h.div.children(
                  MenubarTrigger(h, menu).children("Theme"),
                  MenuPositioner(h, menu).children(
                    MenuPopup(h, menu).children(
                      MenuRadioGroup(h, menu, { label: "Theme" }).children(
                        themes.map(({ label, value }) =>
                          MenuRadioItem(h, menu, { value }).children(label)
                        )
                      )
                    )
                  )
                )
            })
          )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(
        `Theme: ${model.theme}. Panels: ${model.panels.length === 0 ? "none" : model.panels.join(", ")}`
      )
    )
})
