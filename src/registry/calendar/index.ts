import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/calendar.ts?code"
import { CalendarBasic } from "./examples/CalendarBasic.ts"
import calendarBasicCode from "./examples/CalendarBasic.ts?code"
import { CalendarBounds } from "./examples/CalendarBounds.ts"
import calendarBoundsCode from "./examples/CalendarBounds.ts?code"
import { CalendarCard } from "./examples/CalendarCard.ts"
import calendarCardCode from "./examples/CalendarCard.ts?code"
import { CalendarControls } from "./examples/CalendarControls.ts"
import calendarControlsCode from "./examples/CalendarControls.ts?code"
import { CalendarLocale } from "./examples/CalendarLocale.ts"
import calendarLocaleCode from "./examples/CalendarLocale.ts?code"
import { CalendarUnavailable } from "./examples/CalendarUnavailable.ts"
import calendarUnavailableCode from "./examples/CalendarUnavailable.ts?code"

export const entry: ComponentEntry = {
  slug: "calendar",
  name: "Calendar",
  description: "A controlled month grid for picking one date, with full keyboard navigation.",
  kind: "component",
  source,
  examples: [
    {
      id: "basic",
      title: "Basic",
      description: "The selected date and the shown month both live in the Model.",
      code: calendarBasicCode,
      render: (h) => CalendarBasic(h, {})
    },
    {
      id: "bounds",
      title: "Min and max",
      description: "Days outside the bounds are disabled, and keyboard focus stops at them.",
      code: calendarBoundsCode,
      render: (h) => CalendarBounds(h, {})
    },
    {
      id: "unavailable",
      title: "Unavailable days",
      description: "Mark single days as unavailable from the view, here every weekend.",
      code: calendarUnavailableCode,
      render: (h) => CalendarUnavailable(h, {})
    },
    {
      id: "controls",
      title: "Month and year controls",
      description: "The month is a prop, so selects and a Today button can jump anywhere.",
      code: calendarControlsCode,
      render: (h) => CalendarControls(h, {})
    },
    {
      id: "card",
      title: "In a card",
      description: "A borderless calendar inside a card that prints the picked date.",
      code: calendarCardCode,
      render: (h) => CalendarCard(h, {})
    },
    {
      id: "locale",
      title: "Locale and week start",
      description: "Titles, weekday names and the first day of the week follow the locale.",
      code: calendarLocaleCode,
      render: (h) => CalendarLocale(h, {})
    }
  ],
  parts: [
    { name: "root", description: "Any element around the header and the grids. Keep it mounted across month changes." },
    { name: "heading", description: "Per month: any element showing month.title; it labels that month's grid." },
    { name: "previous", description: "The <button> that asks for the previous month." },
    { name: "next", description: "The <button> that asks for the next month." },
    { name: "grid", description: "Per month: the <table> with role=\"grid\"." },
    { name: "weekday", description: "A <th> of the header row: weekday({ element, index })." },
    { name: "cell", description: "Per month: a <td> of the body: month.cell({ element, date })." },
    { name: "day", description: "Per month: the <button> in each cell: month.day({ element, date, unavailable? })." },
    { name: "weekdays", description: "Value: the short and long weekday names in display order." },
    {
      name: "months",
      description: "One entry per shown month: its month (first day), title and weeks, and its heading, grid, cell and day parts."
    }
  ],
  props: [
    { name: "value", type: "DateTime | null", description: "The selected date, normalized to midnight UTC." },
    { name: "month", type: "DateTime", description: "Any date in the first month to show. Controlled." },
    { name: "months", type: "number", description: "How many consecutive months to show. Defaults to 1." },
    { name: "today", type: "DateTime", description: "The current day, passed in so rendering stays pure." },
    { name: "min / max", type: "DateTime", description: "Inclusive bounds. Days outside are natively disabled." },
    { name: "firstDayOfWeek", type: "0 | 1 | ... | 6", description: "Sunday is 0. Defaults to the locale's first day." },
    { name: "locale", type: "string | string[]", description: "BCP 47 tag for titles, weekday names and day labels." },
    { name: "disabled", type: "boolean", description: "Disables every button and all interaction." },
    { name: "readOnly", type: "boolean", description: "Keeps focus and navigation but suppresses Picked." }
  ],
  events: [
    { name: "Picked", description: "{ date }: the user pressed an enabled, available day." },
    { name: "RequestedMonth", description: "{ month }: an arrow, or the keyboard leaving the shown months, asked for another first month." }
  ],
  dataAttributes: [
    { name: "data-selected", description: "On day: the day is value." },
    { name: "data-today", description: "On day: the day is today." },
    { name: "data-outside-month", description: "On day: the day belongs to the previous or next month of its grid." },
    { name: "data-unavailable", description: "On day: drawn with unavailable: true." },
    { name: "data-focused", description: "On day: the day has keyboard focus." },
    { name: "data-disabled", description: "On day, previous, next, root, heading and grid." },
    { name: "data-readonly", description: "On root, heading and grid." }
  ]
}
