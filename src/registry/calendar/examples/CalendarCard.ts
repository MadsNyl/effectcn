import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Calendar } from "@effect/ui-kit"
import { DateTime, Schema } from "effect"
import { Button } from "#ui/button"
import { CalendarGrid, CalendarHeader, CalendarRoot } from "#ui/calendar"

const CalendarCardMessage = UiSchema.TaggedEnum({
  PickedCalendarDate: { date: Schema.DateTimeUtc },
  RequestedCalendarMonth: { month: Schema.DateTimeUtc },
  ClickedClear: {}
})

const today = DateTime.makeUnsafe("2026-11-26T00:00:00Z")

// The calendar's dates are midnight UTC, so format them in UTC.
const longDate = new Intl.DateTimeFormat("en-US", { dateStyle: "full", timeZone: "UTC" })

export const CalendarCard = Html.component({
  name: "CalendarCard",
  model: Schema.Struct({
    date: Schema.NullOr(Schema.DateTimeUtc),
    month: Schema.DateTimeUtc
  }),
  message: CalendarCardMessage
}).make({
  init: () => ({ date: DateTime.add(today, { days: 4 }), month: today }),
  update: {
    PickedCalendarDate: ($, { date }) => $.evolve({ date }),
    RequestedCalendarMonth: ($, { month }) => $.evolve({ month }),
    ClickedClear: ($) => $.evolve({ date: null })
  },
  view: (h, model) =>
    h.section.class("flex w-fit flex-col gap-3.5 rounded-lg border bg-card p-4 shadow-sm").children(
      h.div(
        h.h3.class("m-0 text-sm font-semibold").children("Schedule delivery"),
        h.p.class("m-0 mt-0.5 text-[13px] text-muted-foreground").children(
          "Pick the day the courier should arrive."
        )
      ),
      Calendar(h, {
        props: { value: model.date, month: model.month, today, min: today, locale: "en-US" },
        onEmit: {
          Picked: ({ date }) => CalendarCardMessage.PickedCalendarDate({ date }),
          RequestedMonth: ({ month }) => CalendarCardMessage.RequestedCalendarMonth({ month })
        },
        view: (calendar) =>
          CalendarRoot(h, calendar, { variant: "ghost" }).children(
            CalendarHeader(h, calendar),
            CalendarGrid(h, calendar)
          )
      }),
      h.div.class("flex min-h-7 items-center justify-between gap-2 border-t pt-3").children(
        model.date === null
          ? h.span.class("text-[13px] text-muted-foreground").children("No delivery day yet")
          : h.span.class("text-[13px] font-medium tabular-nums").children(
            DateTime.formatIntl(model.date, longDate)
          ),
        Button(h, {
          variant: "ghost",
          size: "sm",
          props: { disabled: model.date === null },
          onPress: CalendarCardMessage.ClickedClear()
        }).children("Clear")
      )
    )
})
