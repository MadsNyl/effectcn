import type { Component } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import type { ContextMenuParts, Menu } from "@effect/ui-kit"
import { cn } from "#lib/cn"
import {
  MenuCheckboxItem,
  MenuGroup,
  MenuItem,
  MenuLabel,
  MenuLinkItem,
  MenuPopup,
  MenuPositioner,
  MenuRadioGroup,
  MenuRadioItem,
  MenuSeparator,
  MenuShortcut,
  MenuSubTrigger
} from "#ui/menu"

type MenuParts = Component.Headless.Parts<typeof Menu>

/**
 * The area a right click or a long press opens the menu over. It has no look of
 * its own beyond a focus ring: pass the area's classes as `class`, and an `id`
 * when several triggers share one menu, which also keys the element.
 */
export const ContextMenuTrigger = <Msg>(
  h: Html.H<Msg>,
  contextMenu: Pick<ContextMenuParts, "trigger">,
  options: { readonly class?: string | undefined; readonly id?: string | undefined } = {}
) =>
  contextMenu.trigger(
    (options.id === undefined ? h.div : h.div.key(options.id))
      .class(cn(
        "outline-none select-none [-webkit-touch-callout:none] focus-visible:ring-2 focus-visible:ring-ring",
        options.class
      ))
      .attr("id", options.id)
  )

/**
 * The item of the context menu that opens `submenu`, a `Menu` with `parentItem`
 * drawn inside the popup.
 */
export const ContextMenuSubTrigger = <Msg>(
  h: Html.H<Msg>,
  contextMenu: Pick<ContextMenuParts, "item">,
  submenu: Pick<MenuParts, "submenuTrigger">,
  options: { readonly value: string; readonly inset?: boolean | undefined; readonly class?: string | undefined }
) => MenuSubTrigger(h, contextMenu, submenu, options)

// The popup and the items are a Menu's: each helper takes the context menu's parts, or a submenu's.
export const ContextMenuPositioner = MenuPositioner
export const ContextMenuPopup = MenuPopup
export const ContextMenuItem = MenuItem
export const ContextMenuLinkItem = MenuLinkItem
export const ContextMenuCheckboxItem = MenuCheckboxItem
export const ContextMenuRadioGroup = MenuRadioGroup
export const ContextMenuRadioItem = MenuRadioItem
export const ContextMenuGroup = MenuGroup
export const ContextMenuLabel = MenuLabel
export const ContextMenuSeparator = MenuSeparator
export const ContextMenuShortcut = MenuShortcut
