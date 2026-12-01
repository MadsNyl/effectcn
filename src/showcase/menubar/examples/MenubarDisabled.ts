import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Menu, Menubar } from "@effect/ui-kit"
import { Schema } from "effect"
import { MenuItem, MenuPopup, MenuPositioner } from "#ui/menu"
import { MenubarRoot, MenubarTrigger } from "#ui/menubar"

const MenubarDisabledMessage = UiSchema.TaggedEnum({
  RequestedOpenMenu: { menu: Schema.String },
  RequestedCloseMenu: { menu: Schema.String },
  PickedMenuItem: { value: Schema.String }
})

const menus = [
  {
    name: "File",
    disabled: false,
    items: [
      { value: "new", label: "New" },
      { value: "save", label: "Save", disabled: true },
      { value: "save-as", label: "Save as…" }
    ]
  },
  {
    name: "Selection",
    disabled: true,
    items: [{ value: "select-all", label: "Select all" }]
  },
  {
    name: "Help",
    disabled: false,
    items: [
      { value: "docs", label: "Documentation" },
      { value: "shortcuts", label: "Keyboard shortcuts" }
    ]
  }
]

export const MenubarDisabled = Html.component({
  name: "MenubarDisabled",
  model: Schema.Struct({ open: Schema.NullOr(Schema.String), picked: Schema.NullOr(Schema.String) }),
  message: MenubarDisabledMessage
}).make({
  init: () => ({ open: null, picked: null }),
  update: {
    RequestedOpenMenu: ($, { menu }) => $.evolve({ open: menu }),
    RequestedCloseMenu: ($, { menu }) => $.model.open === menu ? $.evolve({ open: null }) : $.model,
    PickedMenuItem: ($, { value }) => $.evolve({ picked: value })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-4").children(
      Menubar(h, {
        // Not modal: the page still scrolls and takes presses while a menu is open.
        props: { modal: false, loopFocus: false },
        view: (menubar) =>
          MenubarRoot(h, menubar, { label: "Document" }).children(
            menus.map(({ disabled, items, name }) =>
              Menu(h, {
                key: name,
                props: { open: model.open === name, items, disabled, sideOffset: 6 },
                onEmit: {
                  RequestedOpen: () => MenubarDisabledMessage.RequestedOpenMenu({ menu: name }),
                  RequestedClose: () => MenubarDisabledMessage.RequestedCloseMenu({ menu: name }),
                  Picked: ({ value }) => MenubarDisabledMessage.PickedMenuItem({ value }),
                  Highlighted: () => undefined,
                  RequestedQuery: () => undefined,
                  Settled: () => undefined
                },
                view: (menu) =>
                  h.div.children(
                    MenubarTrigger(h, menu).children(name),
                    MenuPositioner(h, menu).children(
                      MenuPopup(h, menu).children(
                        items.map(({ label, value }) =>
                          MenuItem(h, menu, { value }).children(label)
                        )
                      )
                    )
                  )
              })
            )
          )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(model.picked === null ? "Selection is disabled, and so is Save" : `Picked ${model.picked}`)
    )
})
