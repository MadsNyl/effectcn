import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/number-field.ts?code"
import { NumberFieldBasic } from "./examples/NumberFieldBasic.ts"
import numberFieldBasicCode from "./examples/NumberFieldBasic.ts?code"
import { NumberFieldFormat } from "./examples/NumberFieldFormat.ts"
import numberFieldFormatCode from "./examples/NumberFieldFormat.ts?code"
import { NumberFieldRange } from "./examples/NumberFieldRange.ts"
import numberFieldRangeCode from "./examples/NumberFieldRange.ts?code"
import { NumberFieldScrub } from "./examples/NumberFieldScrub.ts"
import numberFieldScrubCode from "./examples/NumberFieldScrub.ts?code"
import { NumberFieldStacked } from "./examples/NumberFieldStacked.ts"
import numberFieldStackedCode from "./examples/NumberFieldStacked.ts?code"
import { NumberFieldStates } from "./examples/NumberFieldStates.ts"
import numberFieldStatesCode from "./examples/NumberFieldStates.ts?code"

export const entry: ComponentEntry = {
  slug: "number-field",
  name: "NumberField",
  description: "A controlled input for a number, with stepper buttons, locale formatting and an area to drag across.",
  kind: "component",
  source,
  examples: [
    {
      id: "basic",
      title: "Basic",
      description: "Type a number, press a button or hold it, or use the arrow keys.",
      code: numberFieldBasicCode,
      render: (h) => NumberFieldBasic(h, {})
    },
    {
      id: "range",
      title: "Min, max and step",
      description: "Typed values and steps stay within the range, and a button at its bound is disabled.",
      code: numberFieldRangeCode,
      render: (h) => NumberFieldRange(h, {})
    },
    {
      id: "format",
      title: "Currency, percent and unit",
      description: "The format prop takes the options of Intl.NumberFormat, and the value stays a plain number.",
      code: numberFieldFormatCode,
      render: (h) => NumberFieldFormat(h, {})
    },
    {
      id: "scrub",
      title: "Scrub area",
      description: "A label that changes the value when it is dragged across.",
      code: numberFieldScrubCode,
      render: (h) => NumberFieldScrub(h, {})
    },
    {
      id: "stacked",
      title: "Stacked steppers in a field",
      description: "Both buttons in a column, inside a Field that reports an empty value.",
      code: numberFieldStackedCode,
      render: (h) => NumberFieldStacked(h, {})
    },
    {
      id: "states",
      title: "Disabled and read-only",
      description: "A read-only field keeps focus and selection, and changes nothing.",
      code: numberFieldStatesCode,
      render: (h) => NumberFieldStates(h, {})
    }
  ],
  parts: [
    { name: "root", description: "Any element around every other part. Adds the hidden input that holds the form value." },
    { name: "group", description: "Any element, role=\"group\", around the input and the buttons." },
    { name: "input", description: "The <input> that shows the formatted text." },
    { name: "decrement / increment", description: "decrement({ element, disabled }): a <button> that steps once, and repeats while held." },
    { name: "scrubArea", description: "scrubArea({ element, direction, pixelSensitivity }): any element, dragged across to change the value." },
    { name: "scrubAreaCursor", description: "Any element inside the scrub area. Returns undefined unless a drag holds the pointer lock." }
  ],
  props: [
    { name: "value", type: "number | null", description: "The number, or null for an empty field." },
    { name: "min / max", type: "number", description: "The range. Typed values and steps are kept within it." },
    { name: "step", type: "number | \"any\"", description: "What an arrow key, a button, the wheel and a dragged pixel change the value by. 1 by default." },
    { name: "smallStep / largeStep", type: "number", description: "The step while Alt or Shift is held. 0.1 and 10 by default." },
    { name: "format", type: "Intl.NumberFormatOptions", description: "How the number is written and read, such as { style: \"currency\", currency: \"EUR\" }." },
    { name: "locale", type: "string | string[]", description: "The locale to format and parse with. Pass it when rendering on a server." },
    { name: "allowWheelScrub", type: "boolean", description: "The wheel over the focused input steps the value." },
    { name: "allowOutOfRange", type: "boolean", description: "A typed value may be outside min and max, for your own validation to report." },
    { name: "disabled / readOnly / required", type: "boolean", description: "The state of the field." },
    { name: "name", type: "string", description: "The name the hidden input submits the plain number under." }
  ],
  events: [
    { name: "Updated", description: "{ value, reason, direction? }: each value the user asks for, while typing and for each step." },
    { name: "Committed", description: "{ value, reason }: the value once the user is done: on blur, after a key, and when a button or a drag is released." }
  ],
  dataAttributes: [
    { name: "data-disabled", description: "On every part. On a button, also while the value is at that button's bound." },
    { name: "data-readonly", description: "The field is read-only." },
    { name: "data-required", description: "The field is required." },
    { name: "data-scrubbing", description: "A drag on a scrub area is under way." }
  ]
}
