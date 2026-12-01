import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Calendar } from "@effect/ui-kit"
import { DateTime, Schema } from "effect"
import { CalendarGrid, CalendarHeader, CalendarRoot } from "#ui/calendar"

const CalendarUnavailableMessage = UiSchema.TaggedEnum({
  PickedCalendarDate: { date: Schema.DateTimeUtc },
  RequestedCalendarMonth: { month: Schema.DateTimeUtc }
})

const today = DateTime.makeUnsafe("2026-11-26T00:00:00Z")

const isWeekend = (date: DateTime.Utc) => {
  const weekDay = DateTime.getPartUtc(date, "weekDay")
  return weekDay === 0 || weekDay === 6
}

export const CalendarUnavailable = Html.component({
  name: "CalendarUnavailable",
  model: Schema.Struct({
    date: Schema.NullOr(Schema.DateTimeUtc),
    month: Schema.DateTimeUtc
  }),
  message: CalendarUnavailableMessage
}).make({
  init: () => ({ date: null, month: today }),
  update: {
    PickedCalendarDate: ($, { date }) => $.evolve({ date }),
    RequestedCalendarMonth: ($, { month }) => $.evolve({ month })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-3.5").children(
      Calendar(h, {
        props: { value: model.date, month: model.month, today, locale: "en-US" },
        onEmit: {
          Picked: ({ date }) => CalendarUnavailableMessage.PickedCalendarDate({ date }),
          RequestedMonth: ({ month }) => CalendarUnavailableMessage.RequestedCalendarMonth({ month })
        },
        view: (calendar) =>
          CalendarRoot(h, calendar).children(
            CalendarHeader(h, calendar),
            CalendarGrid(h, calendar, { unavailable: isWeekend })
          )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children("Weekends keep their place in the arrow-key order but can't be picked.")
    )
})
