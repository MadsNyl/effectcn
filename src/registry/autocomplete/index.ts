import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/autocomplete.ts?code"
import { AutocompleteBasic } from "./examples/AutocompleteBasic.ts"
import autocompleteBasicCode from "./examples/AutocompleteBasic.ts?code"
import { AutocompleteCommand } from "./examples/AutocompleteCommand.ts"
import autocompleteCommandCode from "./examples/AutocompleteCommand.ts?code"
import { AutocompleteGroups } from "./examples/AutocompleteGroups.ts"
import autocompleteGroupsCode from "./examples/AutocompleteGroups.ts?code"
import { AutocompleteInline } from "./examples/AutocompleteInline.ts"
import autocompleteInlineCode from "./examples/AutocompleteInline.ts?code"
import { AutocompleteSearch } from "./examples/AutocompleteSearch.ts"
import autocompleteSearchCode from "./examples/AutocompleteSearch.ts?code"

export const entry: ComponentEntry = {
  slug: "autocomplete",
  name: "Autocomplete",
  description: "An input that suggests completions as you type, and keeps whatever text you enter.",
  kind: "component",
  source,
  examples: [
    {
      id: "basic",
      title: "Basic",
      description: "Suggestions filter as you type. Nothing is selected: the text is the value, suggested or not.",
      code: autocompleteBasicCode,
      render: (h) => AutocompleteBasic(h, {})
    },
    {
      id: "inline",
      title: "Inline completion",
      description: "With mode \"both\" the highlighted suggestion completes the text in the input, the added part selected.",
      code: autocompleteInlineCode,
      render: (h) => AutocompleteInline(h, {})
    },
    {
      id: "groups",
      title: "Groups",
      description: "autocomplete.groups splits the filtered items by their group.",
      code: autocompleteGroupsCode,
      render: (h) => AutocompleteGroups(h, {})
    },
    {
      id: "search",
      title: "Search form with an empty state",
      description: "The input is the form field. Picking a suggestion submits the form, and so does Enter on text with no match.",
      code: autocompleteSearchCode,
      render: (h) => AutocompleteSearch(h, {})
    },
    {
      id: "command",
      title: "Command palette",
      description: "With inline the list is drawn in place, always expanded, and the arrow keys move through it from the input.",
      code: autocompleteCommandCode,
      render: (h) => AutocompleteCommand(h, {})
    }
  ],
  parts: [
    { name: "inputGroup", description: "A <div> around the input and its buttons. The popup is placed against it." },
    { name: "input", description: "The <input>, which is the combobox and the form field." },
    { name: "trigger", description: "A <button> that toggles the popup." },
    { name: "icon", description: "A <span> in the trigger." },
    { name: "clear({ element })", description: "A <button> that clears the text. undefined while the text is empty." },
    { name: "label", description: "A <div> that names the input, the list and the popup." },
    { name: "positioner", description: "A <div> the autocomplete places, a manual popover in the top layer." },
    { name: "popup", description: "A <div> in the positioner: the box to style." },
    { name: "list", description: "A <div> around the items: the listbox." },
    { name: "item({ element, value })", description: "A <div> per drawn suggestion. Draw autocomplete.items, the filtered list." },
    { name: "group / groupLabel({ element, group })", description: "A <div> around the items of one of autocomplete.groups, and its label." },
    { name: "separator", description: "A <div> between items." },
    { name: "empty", description: "A <div> whose children show only while no item matches." },
    { name: "status", description: "A <div> live region, for a message such as a count." }
  ],
  props: [
    { name: "open", type: "boolean", description: "Whether the popup shows. Required." },
    { name: "value", type: "string", description: "The input's text. Required." },
    { name: "items", type: "ReadonlyArray<{ value, label, disabled?, group? }>", description: "Every suggestion, in drawing order." },
    { name: "mode", type: "\"list\" | \"both\" | \"inline\" | \"none\"", description: "Whether the text filters the list, and whether the highlighted label shows in the input. Default \"list\"." },
    { name: "filter", type: "\"contains\" | \"startsWith\" | \"endsWith\" | \"none\"", description: "How the text matches labels. Default \"contains\"." },
    { name: "filteredItems", type: "ReadonlyArray<AutocompleteItem>", description: "The items to draw, from your own filter." },
    { name: "limit", type: "number", description: "The most items drawn." },
    { name: "autoHighlight", type: "boolean | \"always\"", description: "Typing highlights the first match. \"always\" also does whenever the list shows." },
    { name: "keepHighlight", type: "boolean", description: "The highlight stays when the pointer leaves the list." },
    { name: "openOnInputClick", type: "boolean", description: "A press on the input opens the popup. Default false." },
    { name: "submitOnItemClick", type: "boolean", description: "Picking an item submits the autocomplete's form." },
    { name: "inline", type: "boolean", description: "The list is drawn without a popup and is always expanded." },
    { name: "disabled / readOnly / required / name / form", type: "as on <input>", description: "Put on the input." },
    { name: "side / align / sideOffset", type: "Positioning", description: "Where the popup goes. side defaults to \"bottom\"." }
  ],
  events: [
    { name: "RequestedOpen({ reason })", description: "Asks for open to be true." },
    { name: "RequestedClose({ reason })", description: "Asks for open to be false." },
    { name: "Updated({ value, reason })", description: "Asks for value to be the new text. A pick asks for the picked label, with reason \"item-press\"." },
    { name: "Highlighted({ value, index, reason })", description: "The highlighted item changed." },
    { name: "Settled({ open })", description: "The popup's transitions ended." }
  ],
  dataAttributes: [
    { name: "data-popup-open", description: "On the input, the input group, the trigger, the icon and the clear button while open." },
    { name: "data-list-empty", description: "On the input, the input group and the trigger while no item matches." },
    { name: "data-disabled / data-readonly", description: "On the input, the input group and the trigger." },
    { name: "data-open / data-closed", description: "On the positioner and the popup." },
    { name: "data-starting-style / data-ending-style", description: "On the popup for the first frame after it opens, and while it closes." },
    { name: "data-side / data-align", description: "On the positioner and the popup: where it ended up." },
    { name: "data-empty", description: "On the positioner, the popup and the list while no item matches." },
    { name: "data-highlighted / data-disabled", description: "On an item." },
    { name: "--anchor-width / --available-height", description: "CSS variables on the positioner, for sizing the popup." },
    { name: "--transform-origin", description: "CSS variable on the popup: the point it grows from." }
  ]
}
