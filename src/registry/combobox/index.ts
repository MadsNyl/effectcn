import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/combobox.ts?code"
import { ComboboxAsync } from "./examples/ComboboxAsync.ts"
import comboboxAsyncCode from "./examples/ComboboxAsync.ts?code"
import { ComboboxBasic } from "./examples/ComboboxBasic.ts"
import comboboxBasicCode from "./examples/ComboboxBasic.ts?code"
import { ComboboxDisabled } from "./examples/ComboboxDisabled.ts"
import comboboxDisabledCode from "./examples/ComboboxDisabled.ts?code"
import { ComboboxGroups } from "./examples/ComboboxGroups.ts"
import comboboxGroupsCode from "./examples/ComboboxGroups.ts?code"
import { ComboboxMultiple } from "./examples/ComboboxMultiple.ts"
import comboboxMultipleCode from "./examples/ComboboxMultiple.ts?code"
import { ComboboxPopupInput } from "./examples/ComboboxPopupInput.ts"
import comboboxPopupInputCode from "./examples/ComboboxPopupInput.ts?code"

export const entry: ComponentEntry = {
  slug: "combobox",
  name: "Combobox",
  description: "An input that filters a list of options as you type, and picks one or more of them.",
  kind: "component",
  source,
  examples: [
    {
      id: "basic",
      title: "Basic",
      description: "Type to filter, Enter to pick. The clear button empties the text and the value.",
      code: comboboxBasicCode,
      render: (h) => ComboboxBasic(h, {})
    },
    {
      id: "multiple",
      title: "Multiple with chips",
      description: "Each value is a chip in front of the input. Backspace removes the last one, and ArrowLeft moves onto the chips.",
      code: comboboxMultipleCode,
      render: (h) => ComboboxMultiple(h, {})
    },
    {
      id: "groups",
      title: "Groups",
      description: "combobox.groups splits the filtered items by their group and drops the empty ones.",
      code: comboboxGroupsCode,
      render: (h) => ComboboxGroups(h, {})
    },
    {
      id: "popup-input",
      title: "Input inside the popup",
      description: "With inputInPopup a button shows the value, and the search input opens with the list.",
      code: comboboxPopupInputCode,
      render: (h) => ComboboxPopupInput(h, {})
    },
    {
      id: "async",
      title: "Async results",
      description: "With filter \"none\" the consumer supplies the items: here a Command answers after a delay, and the status part reports progress.",
      code: comboboxAsyncCode,
      render: (h) => ComboboxAsync(h, {})
    },
    {
      id: "disabled",
      title: "Disabled and read-only",
      description: "A disabled option can be highlighted but not picked. A read-only combobox opens and can be browsed, not changed.",
      code: comboboxDisabledCode,
      render: (h) => ComboboxDisabled(h, {})
    }
  ],
  parts: [
    { name: "inputGroup", description: "A <div> around the input and its buttons. The popup is placed against it." },
    { name: "input", description: "The <input>, which is the combobox. Focus stays here while the list is used." },
    { name: "trigger", description: "A <button> that toggles the popup. With inputInPopup it is the combobox." },
    { name: "icon", description: "A <span> in the trigger." },
    { name: "clear({ element })", description: "A <button> that clears the text and the value. undefined while there is nothing to clear." },
    { name: "chips", description: "A <div> around the chips and the input, with multiple." },
    { name: "chip({ element, value })", description: "A <div> per selected value. Draw combobox.selectedItems." },
    { name: "chipRemove({ element, value })", description: "A <button> in a chip that removes its value." },
    { name: "label", description: "A <div> that names the input, the list and the popup." },
    { name: "value", description: "A <span> in the trigger with the selected label, with inputInPopup." },
    { name: "positioner", description: "A <div> the combobox places, a manual popover in the top layer." },
    { name: "popup", description: "A <div> in the positioner: the box to style." },
    { name: "list", description: "A <div> around the items: the listbox." },
    { name: "item({ element, value })", description: "A <div> per drawn option. Draw combobox.items, the filtered list." },
    { name: "itemIndicator({ element, value })", description: "A <span> in an item, undefined unless it is selected." },
    { name: "group / groupLabel({ element, group })", description: "A <div> around the items of one of combobox.groups, and its label." },
    { name: "separator", description: "A <div> between items." },
    { name: "empty", description: "A <div> whose children show only while no item matches." },
    { name: "status", description: "A <div> live region, for a message such as a count or \"Searching\"." }
  ],
  props: [
    { name: "open", type: "boolean", description: "Whether the popup shows. Required." },
    { name: "inputValue", type: "string", description: "The input's text. Required." },
    { name: "items", type: "ReadonlyArray<{ value, label, disabled?, group? }>", description: "Every option, in drawing order." },
    { name: "value", type: "string | ReadonlyArray<string> | null", description: "The selected value, or the values with multiple." },
    { name: "multiple", type: "boolean", description: "More than one option can be selected. Default false." },
    { name: "filter", type: "\"contains\" | \"startsWith\" | \"endsWith\" | \"none\"", description: "How the text matches labels. Default \"contains\"." },
    { name: "filteredItems", type: "ReadonlyArray<ComboboxItem>", description: "The items to draw, from your own filter." },
    { name: "limit", type: "number", description: "The most items drawn." },
    { name: "autoHighlight", type: "boolean", description: "Typing highlights the first match, so Enter picks it. Default false." },
    { name: "inputInPopup", type: "boolean", description: "The input is drawn inside the popup and the trigger is the combobox." },
    { name: "inline", type: "boolean", description: "The list is drawn without a popup and is always expanded." },
    { name: "openOnInputClick", type: "boolean", description: "A press on the input opens the popup. Default true." },
    { name: "disabled / readOnly / required", type: "boolean", description: "As on a native <input>." },
    { name: "name / form", type: "string", description: "Adds a hidden input, so a form submits the value." },
    { name: "side / align / sideOffset", type: "Positioning", description: "Where the popup goes. side defaults to \"bottom\"." }
  ],
  events: [
    { name: "RequestedOpen({ reason })", description: "Asks for open to be true." },
    { name: "RequestedClose({ reason })", description: "Asks for open to be false." },
    { name: "Picked({ value, reason })", description: "Asks for value to be the whole new selection." },
    { name: "RequestedInputValue({ inputValue, reason })", description: "Asks for inputValue: what was typed, the picked label, or the selected label put back on close." },
    { name: "Highlighted({ value, index, reason })", description: "The highlighted item changed. For a virtualized list to scroll to it." },
    { name: "Settled({ open })", description: "The popup's transitions ended." }
  ],
  dataAttributes: [
    { name: "data-popup-open", description: "On the input, the input group, the trigger, the icon and the clear button while open." },
    { name: "data-list-empty", description: "On the input, the input group and the trigger while no item matches." },
    { name: "data-disabled / data-readonly", description: "On the input, the input group and the trigger." },
    { name: "data-placeholder", description: "On the trigger and the value while nothing is selected." },
    { name: "data-open / data-closed", description: "On the positioner and the popup." },
    { name: "data-starting-style / data-ending-style", description: "On the popup for the first frame after it opens, and while it closes." },
    { name: "data-side / data-align", description: "On the positioner and the popup: where it ended up." },
    { name: "data-empty", description: "On the positioner, the popup and the list while no item matches." },
    { name: "data-selected / data-highlighted / data-disabled", description: "On an item." },
    { name: "--anchor-width / --available-height", description: "CSS variables on the positioner, for sizing the popup." },
    { name: "--transform-origin", description: "CSS variable on the popup: the point it grows from." }
  ]
}
