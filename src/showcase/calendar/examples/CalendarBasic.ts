import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Calendar } from "@effect/ui-kit"
import { DateTime, Schema } from "effect"
import { CalendarGrid, CalendarHeader, CalendarRoot } from "#ui/calendar"

const CalendarBasicMessage = UiSchema.TaggedEnum({
  PickedCalendarDate: { date: Schema.DateTimeUtc },
  RequestedCalendarMonth: { month: Schema.DateTimeUtc }
})

const today = DateTime.makeUnsafe("2026-11-26T00:00:00Z")

export const CalendarBasic = Html.component({
  name: "CalendarBasic",
  model: Schema.Struct({
    date: Schema.NullOr(Schema.DateTimeUtc),
    month: Schema.DateTimeUtc
  }),
  message: CalendarBasicMessage
}).make({
  init: () => ({ date: today, month: today }),
  update: {
    PickedCalendarDate: ($, { date }) => $.evolve({ date }),
    RequestedCalendarMonth: ($, { month }) => $.evolve({ month })
  },
  view: (h, model) =>
    Calendar(h, {
      props: { value: model.date, month: model.month, today, locale: "en-US" },
      onEmit: {
        Picked: ({ date }) => CalendarBasicMessage.PickedCalendarDate({ date }),
        RequestedMonth: ({ month }) => CalendarBasicMessage.RequestedCalendarMonth({ month })
      },
      view: (calendar) =>
        CalendarRoot(h, calendar).children(
          CalendarHeader(h, calendar),
          CalendarGrid(h, calendar)
        )
    })
})
