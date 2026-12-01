import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Calendar } from "@effect/ui-kit"
import { DateTime, Schema } from "effect"
import { CalendarGrid, CalendarHeader, CalendarRoot } from "#ui/calendar"

const CalendarBoundsMessage = UiSchema.TaggedEnum({
  PickedCalendarDate: { date: Schema.DateTimeUtc },
  RequestedCalendarMonth: { month: Schema.DateTimeUtc }
})

const today = DateTime.makeUnsafe("2026-11-26T00:00:00Z")
const lastDay = DateTime.add(today, { days: 30 })

export const CalendarBounds = Html.component({
  name: "CalendarBounds",
  model: Schema.Struct({
    date: Schema.NullOr(Schema.DateTimeUtc),
    month: Schema.DateTimeUtc
  }),
  message: CalendarBoundsMessage
}).make({
  init: () => ({ date: null, month: today }),
  update: {
    PickedCalendarDate: ($, { date }) => $.evolve({ date }),
    RequestedCalendarMonth: ($, { month }) => $.evolve({ month })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-3.5").children(
      Calendar(h, {
        // Days outside min and max are disabled, and so are the arrows past them.
        props: { value: model.date, month: model.month, today, min: today, max: lastDay, locale: "en-US" },
        onEmit: {
          Picked: ({ date }) => CalendarBoundsMessage.PickedCalendarDate({ date }),
          RequestedMonth: ({ month }) => CalendarBoundsMessage.RequestedCalendarMonth({ month })
        },
        view: (calendar) =>
          CalendarRoot(h, calendar).children(
            CalendarHeader(h, calendar),
            CalendarGrid(h, calendar)
          )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children("Bookable from today and 30 days ahead.")
    )
})
