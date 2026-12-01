import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/field.ts?code"
import { FieldBasic } from "./examples/FieldBasic.ts"
import fieldBasicCode from "./examples/FieldBasic.ts?code"
import { FieldControls } from "./examples/FieldControls.ts"
import fieldControlsCode from "./examples/FieldControls.ts?code"
import { FieldDisabled } from "./examples/FieldDisabled.ts"
import fieldDisabledCode from "./examples/FieldDisabled.ts?code"
import { FieldRequired } from "./examples/FieldRequired.ts"
import fieldRequiredCode from "./examples/FieldRequired.ts?code"
import { FieldSlider } from "./examples/FieldSlider.ts"
import fieldSliderCode from "./examples/FieldSlider.ts?code"
import { FieldSwitch } from "./examples/FieldSwitch.ts"
import fieldSwitchCode from "./examples/FieldSwitch.ts?code"
import { FieldValidation } from "./examples/FieldValidation.ts"
import fieldValidationCode from "./examples/FieldValidation.ts?code"

export const entry: ComponentEntry = {
  slug: "field",
  name: "Field",
  description:
    "Groups a control with its label, description and error, and reports whether it is invalid, touched or focused on each of them.",
  kind: "component",
  source,
  examples: [
    {
      id: "basic",
      title: "Label and description",
      description: "The label names the input and the input points at the description, with no id written.",
      code: fieldBasicCode,
      render: (h) => FieldBasic(h, {})
    },
    {
      id: "validation",
      title: "Validation",
      description: "Rules from Validation, mapped to the field with fieldValidationProps, with the error shown as you type.",
      code: fieldValidationCode,
      render: (h) => FieldValidation(h, {})
    },
    {
      id: "required",
      title: "Required",
      description: "A required field that is checked when it loses focus.",
      code: fieldRequiredCode,
      render: (h) => FieldRequired(h, {})
    },
    {
      id: "switch",
      title: "With a switch",
      description: "A horizontal field whose control is a Switch's root.",
      code: fieldSwitchCode,
      render: (h) => FieldSwitch(h, {})
    },
    {
      id: "slider",
      title: "With a slider",
      description: "The field's control is the thumb's range input.",
      code: fieldSliderCode,
      render: (h) => FieldSlider(h, {})
    },
    {
      id: "controls",
      title: "Textarea and select",
      description: "Any native control takes field.control.",
      code: fieldControlsCode,
      render: (h) => FieldControls(h, {})
    },
    {
      id: "disabled",
      title: "Disabled",
      description: "A disabled field disables its control, marks every part and hides its error.",
      code: fieldDisabledCode,
      render: (h) => FieldDisabled(h, {})
    }
  ],
  parts: [
    { name: "root", description: "Any element around the field, usually a <div>." },
    { name: "label", description: "A <label>, pointed at the control's id." },
    { name: "control", description: "An <input>, <textarea>, <select> or <button>. Its result is another kit call's element." },
    { name: "description", description: "Any element. Needs the described prop, so the control points at it." },
    { name: "error", description: "Any element with role=\"alert\". Returns undefined unless the field is invalid and enabled." },
    { name: "group / legend / member", description: "For a control made of several focusable elements, such as a range slider or an OTP field." },
    { name: "focusWithin", description: "Around a trigger and its popup, for a select or a combobox." }
  ],
  props: [
    { name: "invalid", type: "boolean", description: "true marks the field invalid and shows the error, false marks it valid, left out it is neither." },
    { name: "disabled", type: "boolean", description: "Disables the control, sets data-disabled on every part and hides the error." },
    { name: "described", type: "boolean", description: "The field draws a description, so the control gets aria-describedby." },
    { name: "filled", type: "boolean", description: "Sets data-filled. You hold the value, so you say whether there is one." },
    { name: "dirty", type: "boolean", description: "Sets data-dirty. You know the value the field started with." },
    { name: "id", type: "string", description: "The control's id and the label's for. Generated when left out." }
  ],
  dataAttributes: [
    { name: "data-invalid / data-valid", description: "On every part. Neither while invalid is left out." },
    { name: "data-touched", description: "The control has lost focus at least once." },
    { name: "data-focused", description: "The control has focus." },
    { name: "data-filled", description: "From the filled prop." },
    { name: "data-dirty", description: "From the dirty prop." },
    { name: "data-disabled", description: "The field, or a Fieldset around it, is disabled." }
  ]
}
