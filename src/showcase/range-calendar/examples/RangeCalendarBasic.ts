import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { RangeCalendar } from "@effect/ui-kit"
import { DateTime, Schema } from "effect"
import { RangeCalendarGrid, RangeCalendarHeader, RangeCalendarRoot } from "#ui/range-calendar"

const DateRange = Schema.Struct({ start: Schema.DateTimeUtc, end: Schema.DateTimeUtc })

const RangeCalendarBasicMessage = UiSchema.TaggedEnum({
  PickedCalendarRange: { range: DateRange },
  RequestedCalendarMonth: { month: Schema.DateTimeUtc }
})

const today = DateTime.makeUnsafe("2026-11-26T00:00:00Z")

// The calendar's dates are midnight UTC, so format them in UTC.
const shortDate = new Intl.DateTimeFormat("en-US", { dateStyle: "medium", timeZone: "UTC" })

export const RangeCalendarBasic = Html.component({
  name: "RangeCalendarBasic",
  model: Schema.Struct({
    range: Schema.NullOr(DateRange),
    month: Schema.DateTimeUtc
  }),
  message: RangeCalendarBasicMessage
}).make({
  init: () => ({
    range: { start: DateTime.subtract(today, { days: 9 }), end: DateTime.subtract(today, { days: 5 }) },
    month: today
  }),
  update: {
    PickedCalendarRange: ($, { range }) => $.evolve({ range }),
    RequestedCalendarMonth: ($, { month }) => $.evolve({ month })
  },
  view: (h, model) =>
    RangeCalendar(h, {
      props: { value: model.range, month: model.month, today, locale: "en-US" },
      onEmit: {
        Picked: ({ end, start }) => RangeCalendarBasicMessage.PickedCalendarRange({ range: { start, end } }),
        RequestedMonth: ({ month }) => RangeCalendarBasicMessage.RequestedCalendarMonth({ month })
      },
      view: (rangeCalendar) =>
        h.div.class("flex flex-col items-center gap-3.5").children(
          RangeCalendarRoot(h, rangeCalendar).children(
            RangeCalendarHeader(h, rangeCalendar),
            RangeCalendarGrid(h, rangeCalendar)
          ),
          // `anchor` is set between the first press and the second.
          h.p.class("m-0 text-[13px] tabular-nums").children(
            rangeCalendar.anchor !== null
              ? `${DateTime.formatIntl(rangeCalendar.anchor, shortDate)} – pick an end date`
              : model.range === null
              ? "No range picked"
              : shortDate.formatRange(DateTime.toDateUtc(model.range.start), DateTime.toDateUtc(model.range.end))
          )
        )
    })
})
