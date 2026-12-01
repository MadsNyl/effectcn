import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Menu, Menubar } from "@effect/ui-kit"
import { Schema } from "effect"
import { MenuItem, MenuPopup, MenuPositioner, MenuSubTrigger } from "#ui/menu"
import { MenubarRoot, MenubarTrigger } from "#ui/menubar"

const MenubarSubmenuMessage = UiSchema.TaggedEnum({
  RequestedOpenMenu: { menu: Schema.String },
  RequestedCloseMenu: { menu: Schema.String },
  RequestedOpenSubmenu: { submenu: Schema.String },
  RequestedCloseSubmenu: { submenu: Schema.String },
  PickedMenuItem: { value: Schema.String }
})

interface Entry {
  readonly value: string
  readonly label: string
  readonly submenu?: ReadonlyArray<{ readonly value: string; readonly label: string }>
}

const menus: ReadonlyArray<{ readonly name: string; readonly items: ReadonlyArray<Entry> }> = [
  {
    name: "File",
    items: [
      { value: "new", label: "New file" },
      {
        value: "open-recent",
        label: "Open recent",
        submenu: [
          { value: "recent-notes", label: "notes.md" },
          { value: "recent-todo", label: "todo.md" },
          { value: "recent-draft", label: "draft.md" }
        ]
      },
      {
        value: "export",
        label: "Export as",
        submenu: [
          { value: "export-pdf", label: "PDF" },
          { value: "export-html", label: "HTML" }
        ]
      },
      { value: "close", label: "Close window" }
    ]
  },
  {
    name: "Edit",
    items: [
      { value: "undo", label: "Undo" },
      { value: "redo", label: "Redo" },
      {
        value: "find",
        label: "Find",
        submenu: [
          { value: "find-in-file", label: "Find in file…" },
          { value: "find-in-project", label: "Find in project…" },
          { value: "replace", label: "Replace…" }
        ]
      }
    ]
  }
]

export const MenubarSubmenu = Html.component({
  name: "MenubarSubmenu",
  model: Schema.Struct({
    open: Schema.NullOr(Schema.String),
    submenu: Schema.NullOr(Schema.String),
    picked: Schema.NullOr(Schema.String)
  }),
  message: MenubarSubmenuMessage
}).make({
  init: () => ({ open: null, submenu: null, picked: null }),
  update: {
    RequestedOpenMenu: ($, { menu }) => $.evolve({ open: menu, submenu: null }),
    RequestedCloseMenu: ($, { menu }) => $.model.open === menu ? $.evolve({ open: null, submenu: null }) : $.model,
    RequestedOpenSubmenu: ($, { submenu }) => $.evolve({ submenu }),
    RequestedCloseSubmenu: ($, { submenu }) => $.model.submenu === submenu ? $.evolve({ submenu: null }) : $.model,
    PickedMenuItem: ($, { value }) => $.evolve({ picked: value })
  },
  view: (h, model) => {
    const reports = {
      Picked: ({ value }: { readonly value: string }) => MenubarSubmenuMessage.PickedMenuItem({ value }),
      Highlighted: () => undefined,
      RequestedQuery: () => undefined,
      Settled: () => undefined
    }
    return h.div.class("flex flex-col items-center gap-4").children(
      Menubar(h, {
        props: {},
        view: (menubar) =>
          MenubarRoot(h, menubar, { label: "Editor" }).children(
            menus.map(({ items, name }) =>
              Menu(h, {
                key: name,
                props: { open: model.open === name, items, sideOffset: 6 },
                onEmit: {
                  ...reports,
                  RequestedOpen: () => MenubarSubmenuMessage.RequestedOpenMenu({ menu: name }),
                  RequestedClose: () => MenubarSubmenuMessage.RequestedCloseMenu({ menu: name })
                },
                view: (menu) =>
                  h.div.children(
                    MenubarTrigger(h, menu).children(name),
                    MenuPositioner(h, menu).children(
                      MenuPopup(h, menu).children(
                        items.map(({ label, submenu, value }) =>
                          submenu === undefined
                            ? MenuItem(h, menu, { value }).children(label)
                            : Menu(h, {
                              key: value,
                              props: {
                                open: model.submenu === value,
                                items: submenu,
                                parentItem: value,
                                sideOffset: 2,
                                alignOffset: -5
                              },
                              onEmit: {
                                ...reports,
                                RequestedOpen: () => MenubarSubmenuMessage.RequestedOpenSubmenu({ submenu: value }),
                                RequestedClose: () => MenubarSubmenuMessage.RequestedCloseSubmenu({ submenu: value })
                              },
                              view: (nested) =>
                                h.div.children(
                                  MenuSubTrigger(h, menu, nested, { value })
                                    .children(label),
                                  MenuPositioner(h, nested).children(
                                    MenuPopup(h, nested).children(
                                      submenu.map((item) =>
                                        MenuItem(h, nested, { value: item.value })
                                          .children(item.label)
                                      )
                                    )
                                  )
                                )
                            })
                        )
                      )
                    )
                  )
              })
            )
          )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(model.picked === null ? "Nothing picked yet" : `Picked ${model.picked}`)
    )
  }
})
