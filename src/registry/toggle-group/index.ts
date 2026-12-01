import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/toggle-group.ts?code"
import { ToggleGroupDisabled } from "./examples/ToggleGroupDisabled.ts"
import toggleGroupDisabledCode from "./examples/ToggleGroupDisabled.ts?code"
import { ToggleGroupMultiple } from "./examples/ToggleGroupMultiple.ts"
import toggleGroupMultipleCode from "./examples/ToggleGroupMultiple.ts?code"
import { ToggleGroupOutline } from "./examples/ToggleGroupOutline.ts"
import toggleGroupOutlineCode from "./examples/ToggleGroupOutline.ts?code"
import { ToggleGroupSingle } from "./examples/ToggleGroupSingle.ts"
import toggleGroupSingleCode from "./examples/ToggleGroupSingle.ts?code"
import { ToggleGroupSizes } from "./examples/ToggleGroupSizes.ts"
import toggleGroupSizesCode from "./examples/ToggleGroupSizes.ts?code"
import { ToggleGroupVertical } from "./examples/ToggleGroupVertical.ts"
import toggleGroupVerticalCode from "./examples/ToggleGroupVertical.ts?code"

export const entry: ComponentEntry = {
  slug: "toggle-group",
  name: "ToggleGroup",
  description: "A row of toggle buttons that share one value, with one tab stop and arrow-key focus.",
  kind: "component",
  source,
  examples: [
    {
      id: "single",
      title: "Single",
      description: "One item at a time: pressing another releases the first.",
      code: toggleGroupSingleCode,
      render: (h) => ToggleGroupSingle(h, {})
    },
    {
      id: "multiple",
      title: "Multiple",
      description: "With multiple, several items stay pressed at once.",
      code: toggleGroupMultipleCode,
      render: (h) => ToggleGroupMultiple(h, {})
    },
    {
      id: "outline",
      title: "Outline",
      description: "A joined, bordered control with text labels that always keeps one item pressed.",
      code: toggleGroupOutlineCode,
      render: (h) => ToggleGroupOutline(h, {})
    },
    {
      id: "sizes",
      title: "Sizes",
      description: "Small, default and large, set with data-size on the root.",
      code: toggleGroupSizesCode,
      render: (h) => ToggleGroupSizes(h, {})
    },
    {
      id: "vertical",
      title: "Vertical",
      description: "A column of items that moves with the Down and Up keys.",
      code: toggleGroupVerticalCode,
      render: (h) => ToggleGroupVertical(h, {})
    },
    {
      id: "disabled",
      title: "Disabled",
      description: "One disabled item, and a group that is disabled as a whole.",
      code: toggleGroupDisabledCode,
      render: (h) => ToggleGroupDisabled(h, {})
    }
  ],
  parts: [
    { name: "root", description: "A <div> with role=\"group\". Add the items as its children." },
    {
      name: "item",
      description: "item({ element: h.button, value }): one <button> per entry in items. It writes the same attributes as Toggle."
    },
    { name: "value, disabled, multiple, orientation", description: "The group's state, for markup that depends on it." }
  ],
  props: [
    { name: "value", type: "ReadonlyArray<string>", description: "The values of the pressed items. Required." },
    {
      name: "items",
      type: "ReadonlyArray<{ value: string; disabled?: boolean }>",
      description: "Every item, in the order they are drawn. Required."
    },
    { name: "disabled", type: "boolean", description: "Disables every item." },
    { name: "multiple", type: "boolean", description: "Lets several items be pressed at once. Off by default." },
    {
      name: "orientation",
      type: "\"horizontal\" | \"vertical\"",
      description: "Which arrow keys move focus. \"horizontal\" by default."
    },
    { name: "loopFocus", type: "boolean", description: "The arrow keys wrap from the last item to the first. On by default." }
  ],
  events: [
    { name: "Toggled", description: "{ value }: the pressed values the user asked for. Empty when the pressed item was released." }
  ],
  dataAttributes: [
    { name: "data-orientation", description: "On the root: \"horizontal\" or \"vertical\"." },
    { name: "data-multiple", description: "On the root when several items can be pressed." },
    { name: "data-disabled", description: "On the root while the group is disabled, and on each disabled item." },
    { name: "data-pressed", description: "On each pressed item." }
  ]
}
