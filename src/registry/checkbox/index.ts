import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/checkbox.ts?code"
import { CheckboxBasic } from "./examples/CheckboxBasic.ts"
import checkboxBasicCode from "./examples/CheckboxBasic.ts?code"
import { CheckboxCard } from "./examples/CheckboxCard.ts"
import checkboxCardCode from "./examples/CheckboxCard.ts?code"
import { CheckboxDisabled } from "./examples/CheckboxDisabled.ts"
import checkboxDisabledCode from "./examples/CheckboxDisabled.ts?code"
import { CheckboxForm } from "./examples/CheckboxForm.ts"
import checkboxFormCode from "./examples/CheckboxForm.ts?code"
import { CheckboxIndeterminate } from "./examples/CheckboxIndeterminate.ts"
import checkboxIndeterminateCode from "./examples/CheckboxIndeterminate.ts?code"
import { CheckboxWithDescription } from "./examples/CheckboxWithDescription.ts"
import checkboxWithDescriptionCode from "./examples/CheckboxWithDescription.ts?code"

export const entry: ComponentEntry = {
  slug: "checkbox",
  name: "Checkbox",
  description: "A controlled checkbox with a mixed state and a form value.",
  kind: "component",
  source,
  examples: [
    {
      id: "basic",
      title: "Basic",
      description: "A label around the root names the checkbox and toggles it.",
      code: checkboxBasicCode,
      render: (h) => CheckboxBasic(h, {})
    },
    {
      id: "with-description",
      title: "With description",
      description: "A label that points at the root's id, and a description beside it.",
      code: checkboxWithDescriptionCode,
      render: (h) => CheckboxWithDescription(h, {})
    },
    {
      id: "indeterminate",
      title: "Indeterminate",
      description: "A select-all checkbox that is mixed while only some rows are ticked.",
      code: checkboxIndeterminateCode,
      render: (h) => CheckboxIndeterminate(h, {})
    },
    {
      id: "disabled",
      title: "Disabled and read-only",
      description: "A disabled checkbox leaves the tab order. A read-only one keeps focus and ignores clicks.",
      code: checkboxDisabledCode,
      render: (h) => CheckboxDisabled(h, {})
    },
    {
      id: "card",
      title: "Card",
      description: "The whole card is the label, styled from the checkbox inside it.",
      code: checkboxCardCode,
      render: (h) => CheckboxCard(h, {})
    },
    {
      id: "form",
      title: "In a form",
      description: "The root carries a hidden input, so the form submits name and value.",
      code: checkboxFormCode,
      render: (h) => CheckboxForm(h, {})
    }
  ],
  parts: [
    { name: "root", description: "The <button role=\"checkbox\">. It appends the hidden input when there is a value to submit." },
    { name: "indicator", description: "A <span> inside the root for the tick. It stays in the DOM, so hide it with [data-unchecked]." },
    {
      name: "checked, indeterminate, disabled, readOnly, required",
      description: "The state resolved to booleans, for markup that depends on it."
    }
  ],
  props: [
    { name: "checked", type: "boolean", description: "Whether the checkbox is ticked. Unticked when left out." },
    {
      name: "indeterminate",
      type: "boolean",
      description: "Shows neither state, with aria-checked=\"mixed\". A click still emits the opposite of checked."
    },
    { name: "disabled", type: "boolean", description: "Sets the native disabled attribute: skipped by Tab, ignores clicks." },
    { name: "readOnly", type: "boolean", description: "Ignores clicks but stays focusable." },
    { name: "required", type: "boolean", description: "Sets aria-required and data-required. It doesn't block a submit." },
    { name: "name", type: "string", description: "The form field's name. Without it nothing is submitted." },
    { name: "value", type: "string", description: "What a ticked checkbox submits, \"on\" by default. Inside a CheckboxGroup it makes the checkbox a member." },
    { name: "uncheckedValue", type: "string", description: "What an unticked checkbox submits. Nothing when unset." },
    { name: "parent", type: "boolean", description: "Makes the checkbox the parent of the CheckboxGroup around it." },
    { name: "id", type: "string", description: "The root's id, for a label's for attribute." }
  ],
  events: [
    { name: "Toggled", description: "{ checked }: the value the user asked for. Store it and pass it back as checked." }
  ],
  dataAttributes: [
    { name: "data-checked", description: "On root and indicator while ticked." },
    { name: "data-unchecked", description: "On root and indicator while unticked. Neither is present while indeterminate." },
    { name: "data-indeterminate", description: "On root and indicator while mixed." },
    { name: "data-disabled", description: "On root and indicator while disabled." },
    { name: "data-readonly", description: "On root and indicator while read-only." },
    { name: "data-required", description: "On root and indicator while required." },
    { name: "data-parent", description: "On the root of a group's parent checkbox." }
  ]
}
