import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { RangeCalendar } from "@effect/ui-kit"
import { DateTime, Schema } from "effect"
import { Button } from "#ui/button"
import { RangeCalendarGrid, RangeCalendarHeader, RangeCalendarRoot } from "#ui/range-calendar"

const DateRange = Schema.Struct({ start: Schema.DateTimeUtc, end: Schema.DateTimeUtc })
type DateRange = typeof DateRange.Type

const Preset = Schema.Literals(["last-7-days", "last-30-days", "this-month", "last-month"])
type Preset = typeof Preset.Type

const RangeCalendarPresetsMessage = UiSchema.TaggedEnum({
  PickedCalendarRange: { range: DateRange },
  RequestedCalendarMonth: { month: Schema.DateTimeUtc },
  ClickedPreset: { preset: Preset }
})

const today = DateTime.makeUnsafe("2026-11-26T00:00:00Z")
const thisMonth = DateTime.startOf(today, "month")
const lastMonth = DateTime.subtract(thisMonth, { months: 1 })

const presets: ReadonlyArray<{ readonly id: Preset; readonly label: string; readonly range: DateRange }> = [
  { id: "last-7-days", label: "Last 7 days", range: { start: DateTime.subtract(today, { days: 6 }), end: today } },
  { id: "last-30-days", label: "Last 30 days", range: { start: DateTime.subtract(today, { days: 29 }), end: today } },
  {
    id: "this-month",
    label: "This month",
    range: { start: thisMonth, end: DateTime.removeTime(DateTime.endOf(today, "month")) }
  },
  {
    id: "last-month",
    label: "Last month",
    range: { start: lastMonth, end: DateTime.subtract(thisMonth, { days: 1 }) }
  }
]

const sameRange = (a: DateRange | null, b: DateRange) =>
  a !== null &&
  DateTime.toEpochMillis(a.start) === DateTime.toEpochMillis(b.start) &&
  DateTime.toEpochMillis(a.end) === DateTime.toEpochMillis(b.end)

export const RangeCalendarPresets = Html.component({
  name: "RangeCalendarPresets",
  model: Schema.Struct({
    range: Schema.NullOr(DateRange),
    month: Schema.DateTimeUtc
  }),
  message: RangeCalendarPresetsMessage
}).make({
  init: () => ({ range: presets[0]!.range, month: thisMonth }),
  update: {
    PickedCalendarRange: ($, { range }) => $.evolve({ range }),
    RequestedCalendarMonth: ($, { month }) => $.evolve({ month }),
    ClickedPreset: ($, { preset }) => {
      const range = presets.find(({ id }) => id === preset)!.range
      return $.evolve({ range, month: DateTime.startOf(range.end, "month") })
    }
  },
  view: (h, model) =>
    h.div.class("flex w-fit rounded-lg border bg-card shadow-sm").children(
      h.div.class("flex min-w-32 flex-col gap-0.5 border-e p-2").children(
        ...presets.map(({ id, label, range }) =>
          Button(h, {
            size: "sm",
            variant: sameRange(model.range, range) ? "secondary" : "ghost",
            class: "justify-start",
            onPress: RangeCalendarPresetsMessage.ClickedPreset({ preset: id })
          }).attr("aria-pressed", sameRange(model.range, range) ? "true" : "false").children(label)
        )
      ),
      RangeCalendar(h, {
        props: { value: model.range, month: model.month, today, max: today, locale: "en-US" },
        onEmit: {
          Picked: ({ end, start }) => RangeCalendarPresetsMessage.PickedCalendarRange({ range: { start, end } }),
          RequestedMonth: ({ month }) => RangeCalendarPresetsMessage.RequestedCalendarMonth({ month })
        },
        view: (rangeCalendar) =>
          RangeCalendarRoot(h, rangeCalendar, { variant: "ghost", class: "p-3" }).children(
            RangeCalendarHeader(h, rangeCalendar),
            RangeCalendarGrid(h, rangeCalendar)
          )
      })
    )
})
