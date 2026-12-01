import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/date-picker.ts?code"
import { DatePickerBasic } from "./examples/DatePickerBasic.ts"
import datePickerBasicCode from "./examples/DatePickerBasic.ts?code"
import { DatePickerBounded } from "./examples/DatePickerBounded.ts"
import datePickerBoundedCode from "./examples/DatePickerBounded.ts?code"
import { DatePickerDisabled } from "./examples/DatePickerDisabled.ts"
import datePickerDisabledCode from "./examples/DatePickerDisabled.ts?code"
import { DatePickerLabelled } from "./examples/DatePickerLabelled.ts"
import datePickerLabelledCode from "./examples/DatePickerLabelled.ts?code"
import { DatePickerPresets } from "./examples/DatePickerPresets.ts"
import datePickerPresetsCode from "./examples/DatePickerPresets.ts?code"

export const entry: ComponentEntry = {
  slug: "date-picker",
  name: "DatePicker",
  description: "A typed date input with a calendar popup, built on DateField and Calendar.",
  kind: "component",
  source,
  examples: [
    {
      id: "basic",
      title: "Basic",
      description: "Type a date, or open the calendar with the button. Picking a day closes the popup.",
      code: datePickerBasicCode,
      render: (h) => DatePickerBasic(h, {})
    },
    {
      id: "labelled",
      title: "In a field",
      description: "A Field adds the label, a description and the consumer's error; focus may move into the popup.",
      code: datePickerLabelledCode,
      render: (h) => DatePickerLabelled(h, {})
    },
    {
      id: "bounded",
      title: "Bounded",
      description: "min and max apply to the calendar and to typed dates.",
      code: datePickerBoundedCode,
      render: (h) => DatePickerBounded(h, {})
    },
    {
      id: "presets",
      title: "With presets",
      description: "Buttons in the popup write the date, the month and open in one update.",
      code: datePickerPresetsCode,
      render: (h) => DatePickerPresets(h, {})
    },
    {
      id: "disabled",
      title: "Disabled and read-only",
      description: "Disabled suppresses everything; read-only still opens the calendar for browsing.",
      code: datePickerDisabledCode,
      render: (h) => DatePickerDisabled(h, {})
    }
  ],
  parts: [
    { name: "input", description: "The <input>, the DateField's typed date. The popup anchors to it." },
    { name: "trigger", description: "The <button> that opens and closes the popup." },
    { name: "positioner", description: "A <div>, a manual popover placed next to the input." },
    { name: "popup", description: "A <div> with role=\"dialog\" inside the positioner. Give it an aria-label." },
    {
      name: "root, previous, next, weekday",
      description: "The Calendar's shared parts, drawn inside the popup."
    },
    {
      name: "months",
      description: "One entry per shown month, with its title, weeks and heading, grid, cell and day parts."
    },
    { name: "open, side, align", description: "Values: whether the popup shows and where it ended up." },
    { name: "pattern, weekdays", description: "Values of DateField and Calendar." }
  ],
  props: [
    { name: "value", type: "DateTime | null", description: "The date, or null for none." },
    { name: "open", type: "boolean", description: "Whether the popup shows. Required and controlled." },
    { name: "month", type: "DateTime", description: "Any date in the first month the calendar shows." },
    { name: "months", type: "number", description: "How many consecutive months the calendar shows. Defaults to 1." },
    { name: "today", type: "DateTime", description: "The current day." },
    { name: "min / max", type: "DateTime", description: "Inclusive bounds for the calendar and for typed dates." },
    { name: "locale", type: "string | string[]", description: "The locale of the input and the calendar." },
    { name: "name / form / required", type: "string / string / boolean", description: "As DateField takes them." },
    { name: "disabled", type: "boolean", description: "Disables the input, the trigger and the calendar." },
    { name: "readOnly", type: "boolean", description: "The popup opens for browsing, but nothing asks for a date." },
    {
      name: "side / align / sideOffset",
      type: "Positioning options",
      description: "Where the popup goes: bottom and start by default."
    }
  ],
  events: [
    { name: "Picked", description: "{ date }: a typed commit or a day press within the bounds; null when cleared." },
    { name: "RequestedOpen", description: "{ reason }: the trigger was pressed." },
    {
      name: "RequestedClose",
      description: "{ reason }: a day press, Escape, the trigger, an outside press or focus leaving."
    },
    { name: "RequestedMonth", description: "{ month }: calendar navigation, or a pick outside the shown months." }
  ],
  dataAttributes: [
    { name: "data-popup-open", description: "On trigger: the popup is open." },
    { name: "data-open / data-closed", description: "On positioner and popup." },
    { name: "data-side / data-align", description: "On positioner and popup: the placement after collisions." },
    { name: "data-disabled / data-readonly", description: "On trigger, input and the calendar's parts." },
    { name: "data-selected, data-today, ...", description: "On day, as Calendar lists them." }
  ]
}
