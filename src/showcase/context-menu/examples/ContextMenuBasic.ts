import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { ContextMenu } from "@effect/ui-kit"
import { Schema } from "effect"
import { ContextMenuItem, ContextMenuPopup, ContextMenuPositioner, ContextMenuSeparator, ContextMenuShortcut, ContextMenuTrigger } from "#ui/context-menu"

const ContextMenuBasicMessage = UiSchema.TaggedEnum({
  RequestedOpenContextMenu: {},
  RequestedCloseContextMenu: {},
  PickedContextMenuItem: { value: Schema.String }
})

const navigation = [
  { value: "back", label: "Back", shortcut: "⌘[" },
  { value: "forward", label: "Forward", shortcut: "⌘]", disabled: true },
  { value: "reload", label: "Reload", shortcut: "⌘R" }
]

const page = [
  { value: "save", label: "Save page as…", shortcut: "⌘S" },
  { value: "print", label: "Print…", shortcut: "⌘P" },
  { value: "source", label: "View page source", shortcut: "⌥⌘U" }
]

const area =
  "grid min-h-36 w-80 max-w-full place-items-center rounded-md border border-dashed border-input p-4 text-center " +
  "text-[13px] text-muted-foreground transition-colors data-[popup-open]:border-ring data-[popup-open]:bg-brand-wash"

export const ContextMenuBasic = Html.component({
  name: "ContextMenuBasic",
  model: Schema.Struct({ open: Schema.Boolean, picked: Schema.NullOr(Schema.String) }),
  message: ContextMenuBasicMessage
}).make({
  init: () => ({ open: false, picked: null }),
  update: {
    RequestedOpenContextMenu: ($) => $.evolve({ open: true }),
    RequestedCloseContextMenu: ($) => $.evolve({ open: false }),
    PickedContextMenuItem: ($, { value }) => $.evolve({ picked: value })
  },
  view: (h, model) =>
    ContextMenu(h, {
      props: { open: model.open, items: [...navigation, ...page] },
      onEmit: {
        RequestedOpen: () => ContextMenuBasicMessage.RequestedOpenContextMenu(),
        RequestedClose: () => ContextMenuBasicMessage.RequestedCloseContextMenu(),
        Picked: ({ value }) => ContextMenuBasicMessage.PickedContextMenuItem({ value }),
        Highlighted: () => undefined,
        Settled: () => undefined
      },
      view: (contextMenu) => {
        const item = ({ label, shortcut, value }: { readonly value: string; readonly label: string; readonly shortcut: string }) =>
          ContextMenuItem(h, contextMenu, { value }).children(
            label,
            ContextMenuShortcut(h).children(shortcut)
          )
        return h.div.class("flex flex-col items-center gap-4").children(
          ContextMenuTrigger(h, contextMenu, { class: area }).children(
            model.picked === null ? "Right click here" : `Picked ${model.picked}`
          ),
          ContextMenuPositioner(h, contextMenu).children(
            ContextMenuPopup(h, contextMenu).children(
              navigation.map(item),
              ContextMenuSeparator(h, contextMenu),
              page.map(item)
            )
          )
        )
      }
    })
})
