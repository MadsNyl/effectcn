import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/select.ts?code"
import { SelectBasic } from "./examples/SelectBasic.ts"
import selectBasicCode from "./examples/SelectBasic.ts?code"
import { SelectDisabled } from "./examples/SelectDisabled.ts"
import selectDisabledCode from "./examples/SelectDisabled.ts?code"
import { SelectForm } from "./examples/SelectForm.ts"
import selectFormCode from "./examples/SelectForm.ts?code"
import { SelectGroups } from "./examples/SelectGroups.ts"
import selectGroupsCode from "./examples/SelectGroups.ts?code"
import { SelectMultiple } from "./examples/SelectMultiple.ts"
import selectMultipleCode from "./examples/SelectMultiple.ts?code"
import { SelectRich } from "./examples/SelectRich.ts"
import selectRichCode from "./examples/SelectRich.ts?code"
import { SelectScrollable } from "./examples/SelectScrollable.ts"
import selectScrollableCode from "./examples/SelectScrollable.ts?code"
import { SelectSizes } from "./examples/SelectSizes.ts"
import selectSizesCode from "./examples/SelectSizes.ts?code"

export const entry: ComponentEntry = {
  slug: "select",
  name: "Select",
  description: "A button that opens a list of options and shows the selected one.",
  kind: "component",
  source,
  examples: [
    {
      id: "basic",
      title: "Basic",
      description: "By default the popup opens over the trigger, with the selected option on top of the trigger's text.",
      code: selectBasicCode,
      render: (h) => SelectBasic(h, {})
    },
    {
      id: "groups",
      title: "Groups and labels",
      description:
        "Options in labelled groups with separators. With alignItemWithTrigger off, the popup drops below the trigger and flips when it doesn't fit.",
      code: selectGroupsCode,
      render: (h) => SelectGroups(h, {})
    },
    {
      id: "rich",
      title: "Icons and descriptions",
      description: "An item is your markup: the trigger shows the label from items, the option shows what you draw.",
      code: selectRichCode,
      render: (h) => SelectRich(h, {})
    },
    {
      id: "sizes",
      title: "Sizes",
      description: "Three trigger sizes from a data-size attribute.",
      code: selectSizesCode,
      render: (h) => SelectSizes(h, {})
    },
    {
      id: "disabled",
      title: "Disabled and read-only",
      description:
        "Disabled options take keyboard focus but can't be picked. A read-only select opens and can be browsed, not changed.",
      code: selectDisabledCode,
      render: (h) => SelectDisabled(h, {})
    },
    {
      id: "multiple",
      title: "Multiple",
      description: "Picking toggles an option and keeps the popup open. The value is an array.",
      code: selectMultipleCode,
      render: (h) => SelectMultiple(h, {})
    },
    {
      id: "scrollable",
      title: "Scrollable",
      description: "A long list scrolls inside the list part, with arrows that scroll on hover.",
      code: selectScrollableCode,
      render: (h) => SelectScrollable(h, {})
    },
    {
      id: "form",
      title: "In a form",
      description: "With name and required, the select validates and submits like a native one.",
      code: selectFormCode,
      render: (h) => SelectForm(h, {})
    }
  ],
  parts: [
    { name: "label", description: "A <div> that names the trigger. A click focuses the trigger without opening." },
    { name: "trigger", description: "The <button> that opens the popup." },
    { name: "value", description: "A <span> in the trigger, filled with the selected label or the placeholder." },
    { name: "icon", description: "A <span> in the trigger, for a chevron." },
    { name: "backdrop", description: "A <div> under the positioner, in the top layer." },
    { name: "positioner", description: "A <div> the select places, a manual popover in the top layer." },
    { name: "popup", description: "A <div> in the positioner: the listbox, and the box to style." },
    { name: "list", description: "A <div> in the popup that scrolls, when the popup holds more than items." },
    { name: "item({ element, value })", description: "A <div> per option, keyed by its value." },
    { name: "itemText", description: "A <div> in an item: its label, lined up with the trigger's text." },
    {
      name: "itemIndicator({ element, value })",
      description: "A <span> in an item, undefined unless the item is selected or keepMounted is set."
    },
    { name: "group({ element, group })", description: "A <div> around related items." },
    { name: "groupLabel({ element, group })", description: "A <div> in a group that names it." },
    { name: "separator", description: "A <div> between items or groups." },
    {
      name: "scrollUpArrow / scrollDownArrow({ element })",
      description: "A <div> in the popup, drawn while the list can scroll that way."
    },
    { name: "arrow", description: "A <div> in the popup that points at the trigger. Hidden while the popup covers it." }
  ],
  props: [
    { name: "open", type: "boolean", description: "Whether the popup shows. Required: the consumer owns it." },
    {
      name: "items",
      type: "ReadonlyArray<{ value, label, disabled? }>",
      description: "Every option in drawing order. Navigation, typeahead and the trigger's text read them."
    },
    {
      name: "value",
      type: "string | ReadonlyArray<string> | null",
      description: "The selected value, or the values with multiple."
    },
    { name: "multiple", type: "boolean", description: "More than one option can be selected. Default false." },
    { name: "placeholder", type: "string", description: "The trigger's text while nothing is selected." },
    { name: "disabled / readOnly / required", type: "boolean", description: "As on a native <select>." },
    { name: "name / form / autoComplete", type: "string", description: "Adds a hidden input, so a form submits it." },
    {
      name: "alignItemWithTrigger",
      type: "boolean",
      description: "The popup covers the trigger with the selected item over its text. Default true."
    },
    {
      name: "side / align / sideOffset / alignOffset",
      type: "Positioning",
      description: "Where the popup goes when it isn't aligned with the trigger. side defaults to \"bottom\"."
    },
    {
      name: "modal",
      type: "boolean",
      description: "While open, the page doesn't scroll and a press outside only closes. Default true."
    },
    { name: "highlightItemOnHover", type: "boolean", description: "The pointer highlights items. Default true." }
  ],
  events: [
    { name: "RequestedOpen({ reason })", description: "Asks for open to be true." },
    { name: "RequestedClose({ reason })", description: "Asks for open to be false." },
    { name: "Picked({ value, reason })", description: "Asks for value to be the whole new selection." },
    { name: "Settled({ open })", description: "The popup's transitions ended after it opened or closed." }
  ],
  dataAttributes: [
    { name: "data-popup-open", description: "On the trigger and the icon while the popup is open." },
    { name: "data-placeholder", description: "On the trigger and the value while nothing is selected." },
    { name: "data-disabled / data-readonly / data-required", description: "On the trigger, from the props." },
    { name: "data-open / data-closed", description: "On the backdrop, the positioner and the popup." },
    {
      name: "data-starting-style / data-ending-style",
      description: "On the popup for the first frame after it opens, and while it closes."
    },
    {
      name: "data-side / data-align",
      description: "On the positioner and the popup: where it ended up. data-side is \"none\" while it covers the trigger."
    },
    { name: "data-selected", description: "On the selected items." },
    { name: "data-highlighted", description: "On the item with focus." },
    { name: "data-disabled", description: "On a disabled item." },
    { name: "--anchor-width / --available-height", description: "CSS variables on the positioner, for sizing the popup." },
    { name: "--transform-origin", description: "CSS variable on the popup: the point it grows from." }
  ]
}
