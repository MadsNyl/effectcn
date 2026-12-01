import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/radio-group.ts?code"
import { RadioGroupBasic } from "./examples/RadioGroupBasic.ts"
import radioGroupBasicCode from "./examples/RadioGroupBasic.ts?code"
import { RadioGroupCards } from "./examples/RadioGroupCards.ts"
import radioGroupCardsCode from "./examples/RadioGroupCards.ts?code"
import { RadioGroupDescriptions } from "./examples/RadioGroupDescriptions.ts"
import radioGroupDescriptionsCode from "./examples/RadioGroupDescriptions.ts?code"
import { RadioGroupDisabled } from "./examples/RadioGroupDisabled.ts"
import radioGroupDisabledCode from "./examples/RadioGroupDisabled.ts?code"
import { RadioGroupForm } from "./examples/RadioGroupForm.ts"
import radioGroupFormCode from "./examples/RadioGroupForm.ts?code"
import { RadioGroupHorizontal } from "./examples/RadioGroupHorizontal.ts"
import radioGroupHorizontalCode from "./examples/RadioGroupHorizontal.ts?code"

export const entry: ComponentEntry = {
  slug: "radio-group",
  name: "RadioGroup",
  description: "A controlled group of radio buttons with roving focus and arrow-key picking.",
  kind: "component",
  source,
  examples: [
    {
      id: "basic",
      title: "Basic",
      description: "A label around each radio names it. The arrow keys move and pick.",
      code: radioGroupBasicCode,
      render: (h) => RadioGroupBasic(h, {})
    },
    {
      id: "descriptions",
      title: "With descriptions",
      description: "Each radio has a label that points at its id, and a description beside it.",
      code: radioGroupDescriptionsCode,
      render: (h) => RadioGroupDescriptions(h, {})
    },
    {
      id: "cards",
      title: "Cards",
      description: "Each card is the label, filled while the radio inside it is picked.",
      code: radioGroupCardsCode,
      render: (h) => RadioGroupCards(h, {})
    },
    {
      id: "horizontal",
      title: "Horizontal",
      description: "The radios in a row. Left and Right pick as Up and Down do.",
      code: radioGroupHorizontalCode,
      render: (h) => RadioGroupHorizontal(h, {})
    },
    {
      id: "disabled",
      title: "Disabled",
      description: "One disabled option that the arrow keys skip, and a group that is disabled as a whole.",
      code: radioGroupDisabledCode,
      render: (h) => RadioGroupDisabled(h, {})
    },
    {
      id: "form",
      title: "In a form",
      description: "The root holds the hidden input, and is marked invalid when nothing was picked.",
      code: radioGroupFormCode,
      render: (h) => RadioGroupForm(h, {})
    }
  ],
  parts: [
    { name: "root", description: "The <div role=\"radiogroup\">. It appends the hidden input once a radio is picked and name is set." },
    { name: "radio", description: "radio({ element: h.button, value }): one <button role=\"radio\"> per entry in items." },
    {
      name: "indicator",
      description: "indicator({ element: h.span, value, keepMounted? }): undefined while its radio is unchecked and not leaving."
    },
    { name: "value, disabled, readOnly, required, invalid", description: "The group's state, for markup that depends on it." }
  ],
  props: [
    { name: "value", type: "string | null", description: "The picked radio's value, or null when none is. Required." },
    {
      name: "items",
      type: "ReadonlyArray<{ value: string; disabled?: boolean; readOnly?: boolean }>",
      description: "The radios in navigation order. Required."
    },
    { name: "disabled", type: "boolean", description: "Disables every radio and submits nothing." },
    { name: "readOnly", type: "boolean", description: "Keeps the radios focusable and navigable, but nothing is picked." },
    { name: "required", type: "boolean", description: "Sets aria-required on the root and data-required on every part." },
    { name: "invalid", type: "boolean", description: "Sets aria-invalid on the root." },
    { name: "name", type: "string", description: "The hidden input's name. It is submitted when an enabled radio is picked." },
    { name: "form", type: "string", description: "The id of the form the hidden input belongs to, when it sits outside it." }
  ],
  events: [
    { name: "Picked", description: "{ value }: the radio the user chose. Store it and pass it back as value." }
  ],
  dataAttributes: [
    { name: "data-checked / data-unchecked", description: "On each radio and indicator." },
    { name: "data-disabled", description: "On the root, and on each disabled radio and its indicator." },
    { name: "data-readonly", description: "On the root, and on each read-only radio and its indicator." },
    { name: "data-required", description: "On every part of a required group." },
    { name: "data-starting-style", description: "On an indicator for the first frame after its radio is picked." },
    { name: "data-ending-style", description: "On an indicator while it stays mounted to animate out." }
  ]
}
