import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/toolbar.ts?code"
import { ToolbarDisabled } from "./examples/ToolbarDisabled.ts"
import toolbarDisabledCode from "./examples/ToolbarDisabled.ts?code"
import { ToolbarEditor } from "./examples/ToolbarEditor.ts"
import toolbarEditorCode from "./examples/ToolbarEditor.ts?code"
import { ToolbarLinksInput } from "./examples/ToolbarLinksInput.ts"
import toolbarLinksInputCode from "./examples/ToolbarLinksInput.ts?code"
import { ToolbarMenu } from "./examples/ToolbarMenu.ts"
import toolbarMenuCode from "./examples/ToolbarMenu.ts?code"
import { ToolbarVertical } from "./examples/ToolbarVertical.ts"
import toolbarVerticalCode from "./examples/ToolbarVertical.ts?code"

export const entry: ComponentEntry = {
  slug: "toolbar",
  name: "Toolbar",
  description: "A row or column of controls that takes one stop in the Tab order and moves focus with the arrow keys.",
  kind: "component",
  source,
  examples: [
    {
      id: "editor",
      title: "Text editor",
      description: "Two toggle groups and two buttons share one tab stop. Each toggle item is stacked inside a toolbar button.",
      code: toolbarEditorCode,
      render: (h) => ToolbarEditor(h, {})
    },
    {
      id: "menu",
      title: "With a menu",
      description: "A Menu trigger is a toolbar button too. Buttons that reach their limit are disabled but stay focusable.",
      code: toolbarMenuCode,
      render: (h) => ToolbarMenu(h, {})
    },
    {
      id: "vertical",
      title: "Vertical",
      description: "A tool palette. ArrowDown and ArrowUp move through the tools and the zoom buttons.",
      code: toolbarVerticalCode,
      render: (h) => ToolbarVertical(h, {})
    },
    {
      id: "links-input",
      title: "Links and an input",
      description: "Links and a search input are items as well. In the input the arrow keys move the caret and leave only from its ends.",
      code: toolbarLinksInputCode,
      render: (h) => ToolbarLinksInput(h, {})
    },
    {
      id: "disabled",
      title: "Disabled group",
      description: "A group disables its items together. Delete opts out of focusableWhenDisabled, so the arrow keys skip it.",
      code: toolbarDisabledCode,
      render: (h) => ToolbarDisabled(h, {})
    }
  ],
  parts: [
    { name: "root", description: "The <div> with role=\"toolbar\"." },
    { name: "button", description: "A <button> per button item, { element, value }. Stack it on a toggle group's item or a Menu, Select or Dialog trigger." },
    { name: "link", description: "An <a> per link item. A link is never disabled." },
    { name: "input", description: "An <input> per input item. Put at most one in a horizontal toolbar, as its last item." },
    { name: "group", description: "A <div> around some items, { element, value }, that can disable them together." },
    { name: "separator", description: "A <div> between items, across the toolbar's direction." },
    { name: "isDisabled(value)", description: "Whether an item is disabled, for a Menu or Select stacked inside it." }
  ],
  props: [
    { name: "items", type: "Array<{ value, disabled?, focusableWhenDisabled?, group? }>", description: "Every button, link and input in the order they are drawn. Required." },
    { name: "groups", type: "Array<{ value, disabled? }>", description: "Every group drawn with the group part." },
    { name: "disabled", type: "boolean", description: "Disables every button and input." },
    { name: "orientation", type: "\"horizontal\" | \"vertical\"", description: "Right and Left move focus by default; \"vertical\" uses Down and Up." },
    { name: "loopFocus", type: "boolean", description: "The arrow keys wrap from the last item to the first. On by default." }
  ],
  events: [
    { name: "(none)", description: "The toolbar emits nothing: each control inside reports its own press, toggle or choice." }
  ],
  dataAttributes: [
    { name: "data-orientation", description: "On every part. On the separator it is across the toolbar's: \"vertical\" in a horizontal toolbar." },
    { name: "data-disabled", description: "On the root, a group, a button or an input that is disabled." },
    { name: "data-focusable", description: "On a button or input that stays focusable while disabled." },
    { name: "data-pressed", description: "On a toggle group item stacked on a toolbar button." }
  ]
}
