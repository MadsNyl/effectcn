import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/otp-field.ts?code"
import { OTPFieldAlphanumeric } from "./examples/OTPFieldAlphanumeric.ts"
import otpFieldAlphanumericCode from "./examples/OTPFieldAlphanumeric.ts?code"
import { OTPFieldBasic } from "./examples/OTPFieldBasic.ts"
import otpFieldBasicCode from "./examples/OTPFieldBasic.ts?code"
import { OTPFieldForm } from "./examples/OTPFieldForm.ts"
import otpFieldFormCode from "./examples/OTPFieldForm.ts?code"
import { OTPFieldPin } from "./examples/OTPFieldPin.ts"
import otpFieldPinCode from "./examples/OTPFieldPin.ts?code"
import { OTPFieldStates } from "./examples/OTPFieldStates.ts"
import otpFieldStatesCode from "./examples/OTPFieldStates.ts?code"
import { OTPFieldWithSeparator } from "./examples/OTPFieldWithSeparator.ts"
import otpFieldWithSeparatorCode from "./examples/OTPFieldWithSeparator.ts?code"

export const entry: ComponentEntry = {
  slug: "otp-field",
  name: "OTPField",
  description:
    "A row of one-character inputs for a verification code, which move focus as you type and take a pasted code whole.",
  kind: "component",
  source,
  examples: [
    {
      id: "basic",
      title: "Six digits",
      description: "Type, paste, or use the arrow keys and Backspace. Completed fires once every slot is filled.",
      code: otpFieldBasicCode,
      render: (h) => OTPFieldBasic(h, {})
    },
    {
      id: "separator",
      title: "With a separator",
      description: "Two groups of three, named by a label that focuses the first slot.",
      code: otpFieldWithSeparatorCode,
      render: (h) => OTPFieldWithSeparator(h, {})
    },
    {
      id: "pin",
      title: "Masked PIN",
      description: "Four larger slots drawn as password inputs.",
      code: otpFieldPinCode,
      render: (h) => OTPFieldPin(h, {})
    },
    {
      id: "alphanumeric",
      title: "Letters and digits",
      description: "validationType: \"alphanumeric\", stored in upper case, with Rejected for what doesn't fit.",
      code: otpFieldAlphanumericCode,
      render: (h) => OTPFieldAlphanumeric(h, {})
    },
    {
      id: "form",
      title: "In a form",
      description: "A Field names the group and shows the error, and autoSubmit submits the form when the code is complete.",
      code: otpFieldFormCode,
      render: (h) => OTPFieldForm(h, {})
    },
    {
      id: "states",
      title: "Disabled and read-only",
      description: "A read-only field keeps focus and the arrow keys, and drops every edit.",
      code: otpFieldStatesCode,
      render: (h) => OTPFieldStates(h, {})
    }
  ],
  parts: [
    { name: "root", description: "Any element, role=\"group\". Adds the hidden input that submits the whole code." },
    { name: "input", description: "input({ element, index }): the <input> of one slot, by its place in the code from 0." },
    { name: "length", description: "The number of slots, to draw them from." }
  ],
  props: [
    { name: "value", type: "Redacted<string>", description: "The code. Redacted, so it stays out of message logs and history." },
    { name: "length", type: "number", description: "The number of slots." },
    { name: "validationType", type: "\"numeric\" | \"alpha\" | \"alphanumeric\" | \"none\"", description: "Which characters are accepted. \"numeric\" by default." },
    { name: "mask", type: "boolean", description: "Draws each slot as a password input." },
    { name: "autoSubmit", type: "boolean", description: "Submits the form the field belongs to once the stored code is complete." },
    { name: "id", type: "string", description: "The first slot's id, so a <label for> focuses it and names the group." },
    { name: "disabled / readOnly / required", type: "boolean", description: "The state of the field." },
    { name: "name", type: "string", description: "The name the form submits the code under." }
  ],
  events: [
    { name: "Updated", description: "{ value, reason }: the code the user asked for. Store it and pass it back, changed if need be." },
    { name: "Completed", description: "{ value, reason }: the stored code fills every slot after typing or a paste." },
    { name: "Rejected", description: "{ value, reason }: the text held characters the field dropped, or too many." }
  ],
  dataAttributes: [
    { name: "data-filled", description: "On the root, the code isn't empty. On a slot, the slot has a character." },
    { name: "data-complete", description: "Every slot has a character." },
    { name: "data-focused", description: "A slot has focus." },
    { name: "data-disabled / data-readonly / data-required", description: "From the props, on the root and every slot." }
  ]
}
