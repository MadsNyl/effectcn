import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/context-menu.ts?code"
import { ContextMenuBasic } from "./examples/ContextMenuBasic.ts"
import contextMenuBasicCode from "./examples/ContextMenuBasic.ts?code"
import { ContextMenuCheckable } from "./examples/ContextMenuCheckable.ts"
import contextMenuCheckableCode from "./examples/ContextMenuCheckable.ts?code"
import { ContextMenuRows } from "./examples/ContextMenuRows.ts"
import contextMenuRowsCode from "./examples/ContextMenuRows.ts?code"
import { ContextMenuSubmenu } from "./examples/ContextMenuSubmenu.ts"
import contextMenuSubmenuCode from "./examples/ContextMenuSubmenu.ts?code"

export const entry: ComponentEntry = {
  slug: "context-menu",
  name: "ContextMenu",
  description: "A menu that opens at the pointer on a right click, or after a long press on a touch screen.",
  kind: "component",
  source,
  examples: [
    {
      id: "basic",
      title: "Basic",
      description: "Right click the area, or focus it and press Shift+F10 or the Menu key.",
      code: contextMenuBasicCode,
      render: (h) => ContextMenuBasic(h, {})
    },
    {
      id: "submenu",
      title: "Submenus",
      description: "A submenu is a Menu with parentItem, drawn inside the context menu's popup.",
      code: contextMenuSubmenuCode,
      render: (h) => ContextMenuSubmenu(h, {})
    },
    {
      id: "checkable",
      title: "Checkbox and radio items",
      description: "Checkable items keep the menu open, and the area reflects the Model as it changes.",
      code: contextMenuCheckableCode,
      render: (h) => ContextMenuCheckable(h, {})
    },
    {
      id: "rows",
      title: "One menu for every row",
      description: "Several triggers open one menu. RequestedOpen reports the row's id, and the actions change that row.",
      code: contextMenuRowsCode,
      render: (h) => ContextMenuRows(h, {})
    }
  ],
  parts: [
    { name: "trigger", description: "The <div> area a right click or a long press opens the menu over. Gets tabindex=\"0\"." },
    { name: "positioner", description: "A <div>, a manual popover placed at the pointer." },
    { name: "popup", description: "The <div> inside the positioner with role=\"menu\"." },
    { name: "item / linkItem", description: "A <div> or an <a> per value, { element, value }." },
    { name: "checkboxItem / checkboxItemIndicator", description: "An item checked when its entry in items has checked: true, and the <span> shown while it is checked." },
    { name: "radioGroup / radioItem / radioItemIndicator", description: "A <div> around radio items, each checked when its entry in items has checked: true, and the <span> shown in the checked one." },
    { name: "group / groupLabel", description: "A <div> around items and its label, tied together by { group }." },
    { name: "separator", description: "A <div> between items." },
    { name: "backdrop / arrow / finalFocus", description: "A <div> under the popup, an arrow, and an element to focus on close." }
  ],
  props: [
    { name: "open", type: "boolean", description: "Whether the popup shows. The menu only asks, with RequestedOpen and RequestedClose." },
    { name: "items", type: "Array<{ value, label, disabled?, checked? }>", description: "Every item in the order it is drawn. checked marks a checkbox or radio item as checked." },
    { name: "disabled", type: "boolean", description: "The menu ignores the user, and the browser's own menu shows instead." },
    { name: "side / align", type: "Side / Align", description: "\"bottom\" and \"start\" by default, so the popup's corner sits under the pointer." },
    { name: "loopFocus", type: "boolean", description: "The arrow keys wrap from the last item to the first. True by default." },
    { name: "finalFocus", type: "boolean", description: "On close, focus goes back to the element that had it. False leaves it where it is." }
  ],
  events: [
    { name: "RequestedOpen", description: "Asks for open to be true. triggerId is the id the consumer gave the trigger, or null." },
    { name: "RequestedClose", description: "Asks for open to be false: item-press, outside-press, escape-key, focus-out or cancel-open." },
    { name: "Picked", description: "An item was picked. checked is the new state of a checkbox item, and true for a radio item." },
    { name: "Highlighted", description: "The highlighted item changed." },
    { name: "Settled", description: "The popup's transitions ended." }
  ],
  dataAttributes: [
    { name: "data-popup-open / data-pressed", description: "On the trigger while the menu is open from it." },
    { name: "data-starting-style / data-ending-style", description: "On the popup while it enters and exits." },
    { name: "data-side / data-align", description: "On the positioner and the popup." },
    { name: "data-nested", description: "On the popup of a submenu." },
    { name: "data-highlighted", description: "On the item the pointer or the keyboard is on." },
    { name: "data-checked / data-unchecked", description: "On checkbox and radio items and their indicators." },
    { name: "data-disabled", description: "On a disabled item." }
  ]
}
