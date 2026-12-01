import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/menu.ts?code"
import { MenuBasic } from "./examples/MenuBasic.ts"
import menuBasicCode from "./examples/MenuBasic.ts?code"
import { MenuCheckboxItems } from "./examples/MenuCheckboxItems.ts"
import menuCheckboxItemsCode from "./examples/MenuCheckboxItems.ts?code"
import { MenuFilter } from "./examples/MenuFilter.ts"
import menuFilterCode from "./examples/MenuFilter.ts?code"
import { MenuIcons } from "./examples/MenuIcons.ts"
import menuIconsCode from "./examples/MenuIcons.ts?code"
import { MenuOpenOnHover } from "./examples/MenuOpenOnHover.ts"
import menuOpenOnHoverCode from "./examples/MenuOpenOnHover.ts?code"
import { MenuRadioItems } from "./examples/MenuRadioItems.ts"
import menuRadioItemsCode from "./examples/MenuRadioItems.ts?code"
import { MenuSubmenu } from "./examples/MenuSubmenu.ts"
import menuSubmenuCode from "./examples/MenuSubmenu.ts?code"

export const entry: ComponentEntry = {
  slug: "menu",
  name: "Menu",
  description: "A button that opens a list of actions, links, checkbox and radio items, and submenus.",
  kind: "component",
  source,
  examples: [
    {
      id: "basic",
      title: "Basic",
      description: "Actions in a labelled group, with separators and shortcut hints.",
      code: menuBasicCode,
      render: (h) => MenuBasic(h, {})
    },
    {
      id: "icons",
      title: "Icons, a disabled and a destructive item",
      description: "An icon button opens the menu, aligned to its end. A disabled item stays in the arrow keys' order.",
      code: menuIconsCode,
      render: (h) => MenuIcons(h, {})
    },
    {
      id: "checkbox-items",
      title: "Checkbox items",
      description: "A checkbox item reports its new state in Picked and keeps the menu open.",
      code: menuCheckboxItemsCode,
      render: (h) => MenuCheckboxItems(h, {})
    },
    {
      id: "radio-items",
      title: "Radio items",
      description: "Two radio groups in one menu, each with its value in the Model.",
      code: menuRadioItemsCode,
      render: (h) => MenuRadioItems(h, {})
    },
    {
      id: "submenu",
      title: "Submenus",
      description: "A submenu is another Menu with parentItem, drawn inside the popup. It opens on hover or with ArrowRight.",
      code: menuSubmenuCode,
      render: (h) => MenuSubmenu(h, {})
    },
    {
      id: "filter",
      title: "With a filter",
      description: "With a query, focus stays in the input, typing narrows the items and the arrow keys move the highlight.",
      code: menuFilterCode,
      render: (h) => MenuFilter(h, {})
    },
    {
      id: "open-on-hover",
      title: "Open on hover, with links",
      description: "openOnHover opens the menu when the pointer rests on the trigger. Link items are real anchors.",
      code: menuOpenOnHoverCode,
      render: (h) => MenuOpenOnHover(h, {})
    }
  ],
  parts: [
    { name: "trigger", description: "The <button> that opens the popup. Takes { element } and the trigger's own openOnHover, delay, closeDelay and disabled." },
    { name: "positioner", description: "A <div>, a manual popover in the top layer that the menu places next to the trigger." },
    { name: "popup", description: "The <div> inside the positioner with role=\"menu\". Style this one." },
    { name: "item", description: "A <div> per value, { element, value }. Closes the menu when picked." },
    { name: "linkItem", description: "An <a> per value. Enter follows its href." },
    { name: "checkboxItem / checkboxItemIndicator", description: "A <div> per value, { element, value }, checked when its entry in items has checked: true, and the <span> shown while it is checked." },
    { name: "radioGroup / radioItem / radioItemIndicator", description: "A <div> around radio items, a <div> per value checked when its entry in items has checked: true, and the <span> shown in the checked one." },
    { name: "group / groupLabel", description: "A <div> around items and its label, tied together by { group }." },
    { name: "separator", description: "A <div> between items." },
    { name: "submenuTrigger", description: "Applied by a submenu to the parent's item that opens it." },
    { name: "input / list / clear / empty", description: "The filter's <input>, the <div> around the filtered items, a button that empties the input, and the <div> shown when nothing matches." },
    { name: "backdrop / arrow / viewport", description: "A <div> under the popup, an arrow pointing at the trigger, and a wrapper for content that changes between triggers." },
    { name: "contextTrigger", description: "A <div> that opens the menu at the pointer on a right click." }
  ],
  props: [
    { name: "open", type: "boolean", description: "Whether the popup shows. The menu only asks, with RequestedOpen and RequestedClose." },
    { name: "items", type: "Array<{ value, label, disabled?, checked? }>", description: "Every item in the order it is drawn, for navigation, typeahead and filtering. checked marks a checkbox or radio item as checked." },
    { name: "parentItem", type: "string", description: "In a submenu, the value of the parent's item that opens it." },
    { name: "side / align", type: "Side / Align", description: "Where the popup sits against the trigger. \"bottom\" and \"center\" by default, \"inline-end\" and \"start\" in a submenu." },
    { name: "sideOffset / alignOffset", type: "number", description: "The gap to the trigger and the shift along its side, in pixels." },
    { name: "modal", type: "boolean", description: "While open, the page doesn't scroll and a press outside only closes the menu. True by default." },
    { name: "openOnHover", type: "boolean", description: "Resting on the trigger for delay ms opens the menu; leaving closes it after closeDelay." },
    { name: "query", type: "string", description: "The filter's text. Given, the menu filters its items and focus stays in the input part." },
    { name: "filter", type: "\"contains\" | \"startsWith\" | \"endsWith\" | null", description: "How items match the query. null hides none: draw only the items that match." },
    { name: "loopFocus", type: "boolean", description: "The arrow keys wrap from the last item to the first. True by default." },
    { name: "orientation", type: "\"vertical\" | \"horizontal\"", description: "Which arrow keys move between items." },
    { name: "disabled", type: "boolean", description: "The trigger and the items ignore the user." },
    { name: "closeParentOnEsc", type: "boolean", description: "In a submenu, Escape closes the whole menu." }
  ],
  events: [
    { name: "RequestedOpen", description: "Asks for open to be true, with the reason and the id of the trigger pressed." },
    { name: "RequestedClose", description: "Asks for open to be false, with the reason: item-press, outside-press, escape-key, focus-out ..." },
    { name: "Picked", description: "An item was picked. checked is the new state of a checkbox item, and true for a radio item." },
    { name: "Highlighted", description: "The highlighted item changed, to value or to none." },
    { name: "RequestedQuery", description: "Asks for query to change. Also emitted to clear the query after the popup closes." },
    { name: "Settled", description: "The popup's transitions ended, after it opened or closed." }
  ],
  dataAttributes: [
    { name: "data-popup-open", description: "On the trigger and a submenu trigger while their popup is open." },
    { name: "data-open / data-closed", description: "On the backdrop, the positioner and the popup." },
    { name: "data-starting-style / data-ending-style", description: "On the popup for the first frame after it opens and while it closes: the hooks for the enter and exit transition." },
    { name: "data-side / data-align", description: "On the positioner, the popup and the arrow: where the popup ended up." },
    { name: "data-instant", description: "On the positioner and the popup when transitions should be off: \"click\" from the keyboard, \"dismiss\" after Escape, \"trigger-change\", \"group\" in a Menubar." },
    { name: "data-nested", description: "On the popup of a submenu." },
    { name: "data-highlighted", description: "On the item the pointer or the keyboard is on." },
    { name: "data-checked / data-unchecked", description: "On checkbox and radio items and their indicators." },
    { name: "data-disabled", description: "On a disabled trigger or item." }
  ]
}
