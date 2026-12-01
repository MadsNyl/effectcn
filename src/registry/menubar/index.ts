import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/menubar.ts?code"
import { MenubarBasic } from "./examples/MenubarBasic.ts"
import menubarBasicCode from "./examples/MenubarBasic.ts?code"
import { MenubarCheckable } from "./examples/MenubarCheckable.ts"
import menubarCheckableCode from "./examples/MenubarCheckable.ts?code"
import { MenubarDisabled } from "./examples/MenubarDisabled.ts"
import menubarDisabledCode from "./examples/MenubarDisabled.ts?code"
import { MenubarSubmenu } from "./examples/MenubarSubmenu.ts"
import menubarSubmenuCode from "./examples/MenubarSubmenu.ts?code"
import { MenubarVertical } from "./examples/MenubarVertical.ts"
import menubarVerticalCode from "./examples/MenubarVertical.ts?code"

export const entry: ComponentEntry = {
  slug: "menubar",
  name: "Menubar",
  description: "A row of menus, such as File, Edit and View, that the arrow keys move through as one control.",
  kind: "component",
  source,
  examples: [
    {
      id: "basic",
      title: "Basic",
      description: "File, Edit and View. Once one menu is open, hovering or ArrowRight opens the next.",
      code: menubarBasicCode,
      render: (h) => MenubarBasic(h, {})
    },
    {
      id: "submenu",
      title: "Submenus",
      description: "ArrowRight opens the highlighted item's submenu, and otherwise moves to the next menu.",
      code: menubarSubmenuCode,
      render: (h) => MenubarSubmenu(h, {})
    },
    {
      id: "checkable",
      title: "Checkbox and radio items",
      description: "A View menu of checkbox items and a Theme menu with one radio group.",
      code: menubarCheckableCode,
      render: (h) => MenubarCheckable(h, {})
    },
    {
      id: "vertical",
      title: "Vertical",
      description: "With orientation \"vertical\" the popups open beside the bar, and ArrowDown and ArrowUp move between the triggers.",
      code: menubarVerticalCode,
      render: (h) => MenubarVertical(h, {})
    },
    {
      id: "disabled",
      title: "Disabled menus and items, not modal",
      description: "A disabled menu is skipped by the arrow keys. With modal false, the page keeps scrolling while a menu is open.",
      code: menubarDisabledCode,
      render: (h) => MenubarDisabled(h, {})
    }
  ],
  parts: [
    { name: "root", description: "The <div> around the menus, with role=\"menubar\". It adds no markup." },
    { name: "Menu", description: "Each menu is an ordinary Menu call inside the root, with a key. Its trigger becomes a menuitem of the bar." }
  ],
  props: [
    { name: "orientation", type: "\"horizontal\" | \"vertical\"", description: "Which arrow keys move between the triggers, and which side the popups open on." },
    { name: "modal", type: "boolean", description: "While a menu is open, the page doesn't scroll and a press outside only closes the menu. True by default." },
    { name: "disabled", type: "boolean", description: "Every menu in the menubar ignores the user." },
    { name: "loopFocus", type: "boolean", description: "The arrow keys wrap from the last trigger to the first. True by default." }
  ],
  events: [
    { name: "(none)", description: "The menubar emits nothing. Each Menu reports its own RequestedOpen, RequestedClose and Picked: keep which one is open as one value in the Model." }
  ],
  dataAttributes: [
    { name: "data-orientation", description: "On the root: \"horizontal\" or \"vertical\"." },
    { name: "data-modal", description: "On the root while the menubar is modal." },
    { name: "data-has-submenu-open", description: "On the root while one of its menus is open." },
    { name: "data-popup-open", description: "On the trigger of the open menu." },
    { name: "data-instant=\"group\"", description: "On the positioner and the popup when the open menu moves to another trigger: turn the transitions off." },
    { name: "data-highlighted / data-checked / data-disabled", description: "On the items, as in a Menu." }
  ]
}
