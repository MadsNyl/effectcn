import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { RangeCalendar } from "@effect/ui-kit"
import { DateTime, Schema } from "effect"
import { RangeCalendarGrid, RangeCalendarHeader, RangeCalendarRoot } from "#ui/range-calendar"

const DateRange = Schema.Struct({ start: Schema.DateTimeUtc, end: Schema.DateTimeUtc })

const RangeCalendarBoundedMessage = UiSchema.TaggedEnum({
  PickedCalendarRange: { range: DateRange },
  RequestedCalendarMonth: { month: Schema.DateTimeUtc }
})

const today = DateTime.makeUnsafe("2026-11-26T00:00:00Z")
const lastDay = DateTime.add(today, { days: 60 })

const nightsBetween = (start: DateTime.Utc, end: DateTime.Utc) =>
  Math.round((DateTime.toEpochMillis(end) - DateTime.toEpochMillis(start)) / 86_400_000)

export const RangeCalendarBounded = Html.component({
  name: "RangeCalendarBounded",
  model: Schema.Struct({
    stay: Schema.NullOr(DateRange),
    month: Schema.DateTimeUtc
  }),
  message: RangeCalendarBoundedMessage
}).make({
  init: () => ({ stay: null, month: today }),
  update: {
    PickedCalendarRange: ($, { range }) => $.evolve({ stay: range }),
    RequestedCalendarMonth: ($, { month }) => $.evolve({ month })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-3.5").children(
      RangeCalendar(h, {
        props: { value: model.stay, month: model.month, today, min: today, max: lastDay, locale: "en-US" },
        onEmit: {
          Picked: ({ end, start }) => RangeCalendarBoundedMessage.PickedCalendarRange({ range: { start, end } }),
          RequestedMonth: ({ month }) => RangeCalendarBoundedMessage.RequestedCalendarMonth({ month })
        },
        view: (rangeCalendar) =>
          RangeCalendarRoot(h, rangeCalendar).children(
            RangeCalendarHeader(h, rangeCalendar),
            RangeCalendarGrid(h, rangeCalendar)
          )
      }),
      model.stay === null
        ? h.p.class("m-0 text-[13px] tabular-nums text-muted-foreground").children("Check in from today, up to 60 days ahead.")
        : h.p.class("m-0 text-[13px] tabular-nums").children(
          `${nightsBetween(model.stay.start, model.stay.end)} nights, from ${
            DateTime.formatIsoDateUtc(model.stay.start)
          } to ${DateTime.formatIsoDateUtc(model.stay.end)}`
        )
    )
})
