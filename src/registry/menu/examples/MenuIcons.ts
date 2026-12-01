import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Menu } from "@effect/ui-kit"
import { Schema } from "effect"
import { MenuItem, MenuPopup, MenuPositioner, MenuSeparator, MenuShortcut, MenuTrigger } from "#ui/menu"

const MenuIconsMessage = UiSchema.TaggedEnum({
  RequestedOpenMenu: {},
  RequestedCloseMenu: {},
  PickedMenuItem: { value: Schema.String }
})

const actions = [
  { value: "rename", label: "Rename", shortcut: "F2", icon: "M12 20h9M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" },
  { value: "duplicate", label: "Duplicate", shortcut: "⌘D", icon: "M9 9h11v11H9zM5 15H4V4h11v1" },
  { value: "archive", label: "Archive", shortcut: "⌘E", icon: "M3 4h18v4H3zM5 8v12h14V8M10 12h4", disabled: true }
]

const trash = "M3 6h18M8 6V4h8v2M6 6l1 14h10l1-14"

const items = [...actions, { value: "delete", label: "Delete" }]

export const MenuIcons = Html.component({
  name: "MenuIcons",
  model: Schema.Struct({ open: Schema.Boolean, picked: Schema.NullOr(Schema.String) }),
  message: MenuIconsMessage
}).make({
  init: () => ({ open: false, picked: null }),
  update: {
    RequestedOpenMenu: ($) => $.evolve({ open: true }),
    RequestedCloseMenu: ($) => $.evolve({ open: false }),
    PickedMenuItem: ($, { value }) => $.evolve({ picked: value })
  },
  view: (h, model) => {
    const icon = (d: string) =>
      h.el("svg")
        .attrs({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "aria-hidden": "true" })
        .children(h.el("path").attrs({ d, "stroke-linecap": "round", "stroke-linejoin": "round" }))
    return h.div.class("flex flex-col items-center gap-4").children(
      Menu(h, {
        props: { open: model.open, items, align: "end", sideOffset: 6 },
        onEmit: {
          RequestedOpen: () => MenuIconsMessage.RequestedOpenMenu(),
          RequestedClose: () => MenuIconsMessage.RequestedCloseMenu(),
          Picked: ({ value }) => MenuIconsMessage.PickedMenuItem({ value }),
          Highlighted: () => undefined,
          RequestedQuery: () => undefined,
          Settled: () => undefined
        },
        view: (menu) =>
          h.div.children(
            MenuTrigger(h, menu, { size: "icon" }).attr("aria-label", "File actions").children(icon("M5 12h.01M12 12h.01M19 12h.01")),
            MenuPositioner(h, menu).children(
              MenuPopup(h, menu).children(
                actions.map((action) =>
                  MenuItem(h, menu, { value: action.value }).children(
                    icon(action.icon),
                    action.label,
                    MenuShortcut(h).children(action.shortcut)
                  )
                ),
                MenuSeparator(h, menu),
                MenuItem(h, menu, { value: "delete", variant: "destructive" })
                  .children(icon(trash), "Delete", MenuShortcut(h).children("⌘⌫"))
              )
            )
          )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(model.picked === null ? "Archive is disabled" : `Picked ${model.picked}`)
    )
  }
})
