import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/checkbox-group.ts?code"
import { CheckboxGroupBasic } from "./examples/CheckboxGroupBasic.ts"
import checkboxGroupBasicCode from "./examples/CheckboxGroupBasic.ts?code"
import { CheckboxGroupCards } from "./examples/CheckboxGroupCards.ts"
import checkboxGroupCardsCode from "./examples/CheckboxGroupCards.ts?code"
import { CheckboxGroupDisabled } from "./examples/CheckboxGroupDisabled.ts"
import checkboxGroupDisabledCode from "./examples/CheckboxGroupDisabled.ts?code"
import { CheckboxGroupForm } from "./examples/CheckboxGroupForm.ts"
import checkboxGroupFormCode from "./examples/CheckboxGroupForm.ts?code"
import { CheckboxGroupHorizontal } from "./examples/CheckboxGroupHorizontal.ts"
import checkboxGroupHorizontalCode from "./examples/CheckboxGroupHorizontal.ts?code"
import { CheckboxGroupParent } from "./examples/CheckboxGroupParent.ts"
import checkboxGroupParentCode from "./examples/CheckboxGroupParent.ts?code"

export const entry: ComponentEntry = {
  slug: "checkbox-group",
  name: "CheckboxGroup",
  description: "Shares one list of ticked values among the checkboxes inside it, with an optional parent checkbox.",
  kind: "component",
  source,
  examples: [
    {
      id: "basic",
      title: "Basic",
      description: "Each checkbox with a value is a member, ticked while the group's value holds it.",
      code: checkboxGroupBasicCode,
      render: (h) => CheckboxGroupBasic(h, {})
    },
    {
      id: "parent",
      title: "Parent checkbox",
      description: "Given allValues, a parent checkbox ticks all, none, or brings the last mix back.",
      code: checkboxGroupParentCode,
      render: (h) => CheckboxGroupParent(h, {})
    },
    {
      id: "horizontal",
      title: "Horizontal chips",
      description: "The members in a row, each root drawn as a pill with its text inside.",
      code: checkboxGroupHorizontalCode,
      render: (h) => CheckboxGroupHorizontal(h, {})
    },
    {
      id: "cards",
      title: "Cards",
      description: "A grid of cards, each a label around its member.",
      code: checkboxGroupCardsCode,
      render: (h) => CheckboxGroupCards(h, {})
    },
    {
      id: "disabled",
      title: "Disabled",
      description: "A disabled member keeps its state under the parent. A disabled group disables every member.",
      code: checkboxGroupDisabledCode,
      render: (h) => CheckboxGroupDisabled(h, {})
    },
    {
      id: "form",
      title: "In a form",
      description: "Every ticked member submits its value under the group's name.",
      code: checkboxGroupFormCode,
      render: (h) => CheckboxGroupForm(h, {})
    }
  ],
  parts: [
    { name: "root", description: "Any element, usually a <div>. It gets role=\"group\" and adds no markup." },
    { name: "value, disabled", description: "The group's state, for markup that depends on it." }
  ],
  props: [
    { name: "value", type: "ReadonlyArray<string>", description: "The values of the ticked members. Required." },
    {
      name: "allValues",
      type: "ReadonlyArray<string>",
      description: "The values of every member, in order. Needed for a parent checkbox."
    },
    { name: "disabled", type: "boolean", description: "Disables every checkbox in the group." },
    { name: "name", type: "string", description: "The form name of each member that has no name of its own." },
    {
      name: "Checkbox value",
      type: "string",
      description: "On a Checkbox inside the group: makes it a member. The group decides whether it is ticked."
    },
    {
      name: "Checkbox parent",
      type: "boolean",
      description: "On a Checkbox inside the group: makes it the parent, mixed while some members are ticked."
    }
  ],
  events: [
    { name: "Updated", description: "{ value }: the ticked values after a member or the parent was clicked." }
  ],
  dataAttributes: [
    { name: "data-disabled", description: "On the root while the group is disabled." },
    { name: "data-parent", description: "On the root of the parent Checkbox." },
    { name: "data-checked / data-unchecked / data-indeterminate", description: "On each Checkbox, as the group decided." }
  ]
}
