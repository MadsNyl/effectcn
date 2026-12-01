import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { ContextMenu, Menu } from "@effect/ui-kit"
import { Schema } from "effect"
import { ContextMenuItem, ContextMenuPopup, ContextMenuPositioner, ContextMenuSeparator, ContextMenuSubTrigger, ContextMenuTrigger } from "#ui/context-menu"

const ContextMenuSubmenuMessage = UiSchema.TaggedEnum({
  RequestedOpenContextMenu: {},
  RequestedCloseContextMenu: {},
  RequestedOpenSubmenu: { submenu: Schema.String },
  RequestedCloseSubmenu: { submenu: Schema.String },
  PickedContextMenuItem: { value: Schema.String }
})

const items = [
  { value: "open", label: "Open" },
  { value: "open-with", label: "Open with" },
  { value: "share", label: "Share" },
  { value: "delete", label: "Move to trash" }
]

const submenus = [
  {
    parentItem: "open-with",
    label: "Open with",
    items: [
      { value: "preview", label: "Preview" },
      { value: "editor", label: "Text editor" },
      { value: "browser", label: "Browser" }
    ]
  },
  {
    parentItem: "share",
    label: "Share",
    items: [
      { value: "email", label: "Email" },
      { value: "message", label: "Message" },
      { value: "copy-link", label: "Copy link" }
    ]
  }
]

const area =
  "grid min-h-36 w-80 max-w-full place-items-center rounded-md border border-dashed border-input p-4 text-center " +
  "text-[13px] text-muted-foreground transition-colors data-[popup-open]:border-ring data-[popup-open]:bg-brand-wash"

export const ContextMenuSubmenu = Html.component({
  name: "ContextMenuSubmenu",
  model: Schema.Struct({
    open: Schema.Boolean,
    submenu: Schema.NullOr(Schema.String),
    picked: Schema.NullOr(Schema.String)
  }),
  message: ContextMenuSubmenuMessage
}).make({
  init: () => ({ open: false, submenu: null, picked: null }),
  update: {
    RequestedOpenContextMenu: ($) => $.evolve({ open: true }),
    RequestedCloseContextMenu: ($) => $.evolve({ open: false, submenu: null }),
    RequestedOpenSubmenu: ($, { submenu }) => $.evolve({ submenu }),
    RequestedCloseSubmenu: ($, { submenu }) => $.model.submenu === submenu ? $.evolve({ submenu: null }) : $.model,
    PickedContextMenuItem: ($, { value }) => $.evolve({ picked: value })
  },
  view: (h, model) => {
    const picked = ({ value }: { readonly value: string }) => ContextMenuSubmenuMessage.PickedContextMenuItem({ value })
    return ContextMenu(h, {
      key: "root",
      props: { open: model.open, items },
      onEmit: {
        RequestedOpen: () => ContextMenuSubmenuMessage.RequestedOpenContextMenu(),
        RequestedClose: () => ContextMenuSubmenuMessage.RequestedCloseContextMenu(),
        Picked: picked,
        Highlighted: () => undefined,
        Settled: () => undefined
      },
      view: (contextMenu) =>
        h.div.class("flex flex-col items-center gap-4").children(
          ContextMenuTrigger(h, contextMenu, { class: area }).children(
            model.picked === null ? "Right click report.pdf" : `Picked ${model.picked}`
          ),
          ContextMenuPositioner(h, contextMenu).children(
            ContextMenuPopup(h, contextMenu).children(
              ContextMenuItem(h, contextMenu, { value: "open" }).children("Open"),
              // A submenu is a Menu with `parentItem`, drawn inside the popup.
              submenus.map(({ items, label, parentItem }) =>
                Menu(h, {
                  key: parentItem,
                  props: { open: model.submenu === parentItem, items, parentItem, sideOffset: 2, alignOffset: -5 },
                  onEmit: {
                    RequestedOpen: () => ContextMenuSubmenuMessage.RequestedOpenSubmenu({ submenu: parentItem }),
                    RequestedClose: () => ContextMenuSubmenuMessage.RequestedCloseSubmenu({ submenu: parentItem }),
                    Picked: picked,
                    Highlighted: () => undefined,
                    RequestedQuery: () => undefined,
                    Settled: () => undefined
                  },
                  view: (submenu) =>
                    h.div.children(
                      ContextMenuSubTrigger(h, contextMenu, submenu, { value: parentItem }).children(label),
                      ContextMenuPositioner(h, submenu).children(
                        ContextMenuPopup(h, submenu).children(
                          items.map((item) =>
                            ContextMenuItem(h, submenu, { value: item.value })
                              .children(item.label)
                          )
                        )
                      )
                    )
                })
              ),
              ContextMenuSeparator(h, contextMenu),
              ContextMenuItem(h, contextMenu, { value: "delete", variant: "destructive" }).children("Move to trash")
            )
          )
        )
    })
  }
})
