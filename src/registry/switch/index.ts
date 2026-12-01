import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/switch.ts?code"
import { SwitchBasic } from "./examples/SwitchBasic.ts"
import switchBasicCode from "./examples/SwitchBasic.ts?code"
import { SwitchCard } from "./examples/SwitchCard.ts"
import switchCardCode from "./examples/SwitchCard.ts?code"
import { SwitchDisabled } from "./examples/SwitchDisabled.ts"
import switchDisabledCode from "./examples/SwitchDisabled.ts?code"
import { SwitchForm } from "./examples/SwitchForm.ts"
import switchFormCode from "./examples/SwitchForm.ts?code"
import { SwitchSettings } from "./examples/SwitchSettings.ts"
import switchSettingsCode from "./examples/SwitchSettings.ts?code"
import { SwitchSizes } from "./examples/SwitchSizes.ts"
import switchSizesCode from "./examples/SwitchSizes.ts?code"

export const entry: ComponentEntry = {
  slug: "switch",
  name: "Switch",
  description: "A control that turns a setting on or off.",
  kind: "view-function",
  source,
  examples: [
    {
      id: "basic",
      title: "Basic",
      description: "A label around the root names the switch and toggles it.",
      code: switchBasicCode,
      render: (h) => SwitchBasic(h, {})
    },
    {
      id: "sizes",
      title: "Sizes",
      description: "Small, default and large, set with data-size on the root.",
      code: switchSizesCode,
      render: (h) => SwitchSizes(h, {})
    },
    {
      id: "settings",
      title: "Settings list",
      description: "Each row has a label and a description, with the switch on the right.",
      code: switchSettingsCode,
      render: (h) => SwitchSettings(h, {})
    },
    {
      id: "disabled",
      title: "Disabled and read-only",
      description: "A disabled switch leaves the tab order. A read-only one keeps focus and ignores clicks.",
      code: switchDisabledCode,
      render: (h) => SwitchDisabled(h, {})
    },
    {
      id: "card",
      title: "Card",
      description: "The whole card is the label, and its text follows parts.checked.",
      code: switchCardCode,
      render: (h) => SwitchCard(h, {})
    },
    {
      id: "form",
      title: "In a form",
      description: "A switch with a name submits its value through a hidden input.",
      code: switchFormCode,
      render: (h) => SwitchForm(h, {})
    }
  ],
  parts: [
    { name: "root", description: "The <button role=\"switch\">. It adds the hidden input that carries the form value." },
    { name: "thumb", description: "A <span> inside the root." },
    { name: "checked, disabled, readOnly, required", description: "The state as booleans, for markup that depends on it." }
  ],
  props: [
    { name: "checked", type: "boolean", description: "Whether the switch is on. Required." },
    { name: "disabled", type: "boolean", description: "Sets the native disabled attribute: skipped by Tab, ignores clicks." },
    { name: "readOnly", type: "boolean", description: "Ignores clicks but stays focusable." },
    { name: "required", type: "boolean", description: "Sets aria-required and data-required. It doesn't block a submit." },
    { name: "name", type: "string", description: "The form field's name. Without it nothing is submitted." },
    { name: "value", type: "string", description: "What an on switch submits, \"on\" by default." },
    { name: "uncheckedValue", type: "string", description: "What an off switch submits. Nothing when unset." }
  ],
  events: [
    { name: "onToggle", description: "({ checked }) => message: the value the user asked for. Store it and pass it back as checked." }
  ],
  dataAttributes: [
    { name: "data-checked", description: "On root and thumb while on." },
    { name: "data-unchecked", description: "On root and thumb while off." },
    { name: "data-disabled", description: "On root and thumb while disabled." },
    { name: "data-readonly", description: "On root and thumb while read-only." },
    { name: "data-required", description: "On root and thumb while required." }
  ]
}
