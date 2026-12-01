import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { RangeCalendar } from "@effect/ui-kit"
import { DateTime, Schema } from "effect"
import { RangeCalendarGrid, RangeCalendarHeader, RangeCalendarRoot } from "#ui/range-calendar"

const DateRange = Schema.Struct({ start: Schema.DateTimeUtc, end: Schema.DateTimeUtc })

const RangeCalendarUnavailableMessage = UiSchema.TaggedEnum({
  PickedCalendarRange: { range: DateRange },
  RequestedCalendarMonth: { month: Schema.DateTimeUtc }
})

const today = DateTime.makeUnsafe("2026-11-26T00:00:00Z")

const booked = new Set(["2026-12-05", "2026-12-06", "2026-12-07", "2026-12-18", "2026-12-19"])

const isBooked = (date: DateTime.Utc) => booked.has(DateTime.formatIsoDateUtc(date))

const spansBooked = (start: DateTime.Utc, end: DateTime.Utc) => {
  for (let day = start; DateTime.isLessThanOrEqualTo(day, end); day = DateTime.add(day, { days: 1 })) {
    if (isBooked(day)) return true
  }
  return false
}

export const RangeCalendarUnavailable = Html.component({
  name: "RangeCalendarUnavailable",
  model: Schema.Struct({
    stay: Schema.NullOr(DateRange),
    month: Schema.DateTimeUtc,
    rejected: Schema.Boolean
  }),
  message: RangeCalendarUnavailableMessage
}).make({
  init: () => ({ stay: null, month: DateTime.makeUnsafe("2026-12-01T00:00:00Z"), rejected: false }),
  update: {
    // A booked day can't start or end a range, but a range can still span one.
    PickedCalendarRange: ($, { range }) =>
      spansBooked(range.start, range.end)
        ? $.evolve({ rejected: true })
        : $.evolve({ stay: range, rejected: false }),
    RequestedCalendarMonth: ($, { month }) => $.evolve({ month })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-3.5").children(
      RangeCalendar(h, {
        props: { value: model.stay, month: model.month, today, min: today, locale: "en-US" },
        onEmit: {
          Picked: ({ end, start }) => RangeCalendarUnavailableMessage.PickedCalendarRange({ range: { start, end } }),
          RequestedMonth: ({ month }) => RangeCalendarUnavailableMessage.RequestedCalendarMonth({ month })
        },
        view: (rangeCalendar) =>
          RangeCalendarRoot(h, rangeCalendar).children(
            RangeCalendarHeader(h, rangeCalendar),
            RangeCalendarGrid(h, rangeCalendar, { unavailable: isBooked })
          )
      }),
      model.rejected
        ? h.p.class("m-0 text-[13px] tabular-nums text-destructive").attr("role", "alert").children(
          "Those dates include nights that are already booked."
        )
        : h.p.class("m-0 text-[13px] tabular-nums text-muted-foreground").children(
          model.stay === null
            ? "Struck-through nights are booked."
            : `Booked ${DateTime.formatIsoDateUtc(model.stay.start)} to ${DateTime.formatIsoDateUtc(model.stay.end)}`
        )
    )
})
