import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/range-calendar.ts?code"
import { RangeCalendarBasic } from "./examples/RangeCalendarBasic.ts"
import rangeCalendarBasicCode from "./examples/RangeCalendarBasic.ts?code"
import { RangeCalendarBounded } from "./examples/RangeCalendarBounded.ts"
import rangeCalendarBoundedCode from "./examples/RangeCalendarBounded.ts?code"
import { RangeCalendarPresets } from "./examples/RangeCalendarPresets.ts"
import rangeCalendarPresetsCode from "./examples/RangeCalendarPresets.ts?code"
import { RangeCalendarReadOnly } from "./examples/RangeCalendarReadOnly.ts"
import rangeCalendarReadOnlyCode from "./examples/RangeCalendarReadOnly.ts?code"
import { RangeCalendarUnavailable } from "./examples/RangeCalendarUnavailable.ts"
import rangeCalendarUnavailableCode from "./examples/RangeCalendarUnavailable.ts?code"

export const entry: ComponentEntry = {
  slug: "range-calendar",
  name: "RangeCalendar",
  description: "A controlled month grid for picking a start and an end date, with a live preview of the range.",
  kind: "component",
  source,
  examples: [
    {
      id: "basic",
      title: "Basic",
      description: "The first press sets the anchor, hovering previews the range and the second press commits it.",
      code: rangeCalendarBasicCode,
      render: (h) => RangeCalendarBasic(h, {})
    },
    {
      id: "presets",
      title: "With presets",
      description: "Preset buttons write the range and the shown month straight into the Model.",
      code: rangeCalendarPresetsCode,
      render: (h) => RangeCalendarPresets(h, {})
    },
    {
      id: "bounded",
      title: "Bounded",
      description: "min and max limit both ends of the range.",
      code: rangeCalendarBoundedCode,
      render: (h) => RangeCalendarBounded(h, {})
    },
    {
      id: "unavailable",
      title: "Unavailable days",
      description: "A range may span unavailable days, so the consumer validates it in update.",
      code: rangeCalendarUnavailableCode,
      render: (h) => RangeCalendarUnavailable(h, {})
    },
    {
      id: "read-only",
      title: "Read-only",
      description: "Shows a fixed range that can be browsed but not changed.",
      code: rangeCalendarReadOnlyCode,
      render: (h) => RangeCalendarReadOnly(h, {})
    }
  ],
  parts: [
    { name: "root", description: "Any element around the header and the grids." },
    { name: "heading", description: "Per month: any element showing month.title." },
    { name: "previous / next", description: "The <button>s that ask for the neighbouring month." },
    { name: "grid", description: "Per month: the <table>, with aria-multiselectable." },
    { name: "weekday", description: "A <th> of the header row: weekday({ element, index })." },
    { name: "cell", description: "Per month: a <td> of the body: month.cell({ element, date })." },
    { name: "day", description: "Per month: the <button> in each cell: month.day({ element, date, unavailable? })." },
    { name: "anchor", description: "Value: the first day of a range in progress, or null." },
    { name: "weekdays, months", description: "As Calendar exposes them: each month carries its title, weeks and parts." }
  ],
  props: [
    { name: "value", type: "{ start: DateTime, end: DateTime } | null", description: "The committed range." },
    { name: "month", type: "DateTime", description: "Any date in the first month to show. Controlled." },
    { name: "months", type: "number", description: "How many consecutive months to show. Defaults to 1." },
    { name: "today", type: "DateTime", description: "The current day." },
    { name: "min / max", type: "DateTime", description: "Inclusive bounds for both ends." },
    { name: "firstDayOfWeek", type: "0 | 1 | ... | 6", description: "Defaults to the locale's first day." },
    { name: "locale", type: "string | string[]", description: "BCP 47 tag for titles and names." },
    { name: "disabled", type: "boolean", description: "Disables every button; no anchor, no preview." },
    { name: "readOnly", type: "boolean", description: "Browsable, but sets no anchor and shows no preview." }
  ],
  events: [
    { name: "Picked", description: "{ start, end }: the second press of a range, with the two days in order." },
    { name: "RequestedMonth", description: "{ month }: an arrow or the keyboard asked for another month." }
  ],
  dataAttributes: [
    { name: "data-selected", description: "On day: the day is in value, the committed range." },
    { name: "data-in-range", description: "On day: the day is in the range shown, preview or value." },
    { name: "data-range-start", description: "On day: the first day of the range shown." },
    { name: "data-range-end", description: "On day: the last day of the range shown." },
    { name: "data-today", description: "On day: the day is today." },
    { name: "data-outside-month", description: "On day: the day belongs to a neighbouring month." },
    { name: "data-unavailable", description: "On day: drawn with unavailable: true." },
    { name: "data-disabled", description: "On day, previous, next, root, heading and grid." },
    { name: "data-readonly", description: "On root, heading and grid." }
  ]
}
