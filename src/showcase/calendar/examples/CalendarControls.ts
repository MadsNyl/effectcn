import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Calendar } from "@effect/ui-kit"
import { DateTime, Schema } from "effect"
import { Button } from "#ui/button"
import { CalendarGrid, CalendarHeading, CalendarNext, CalendarPrevious, CalendarRoot } from "#ui/calendar"

const CalendarControlsMessage = UiSchema.TaggedEnum({
  PickedCalendarDate: { date: Schema.DateTimeUtc },
  RequestedCalendarMonth: { month: Schema.DateTimeUtc },
  PickedMonthSelect: { month: Schema.Number },
  PickedYearSelect: { year: Schema.Number },
  ClickedToday: {}
})

const today = DateTime.makeUnsafe("2026-11-26T00:00:00Z")

const months = [
  "January",
  "February",
  "March",
  "April",
  "May",
  "June",
  "July",
  "August",
  "September",
  "October",
  "November",
  "December"
]

const years = Array.from({ length: 11 }, (_, index) => 2021 + index)

const select = "h-7 rounded-sm border border-input bg-background px-1.5 text-[13px] hover:bg-accent"

export const CalendarControls = Html.component({
  name: "CalendarControls",
  model: Schema.Struct({
    date: Schema.NullOr(Schema.DateTimeUtc),
    month: Schema.DateTimeUtc
  }),
  message: CalendarControlsMessage
}).make({
  init: () => ({ date: today, month: DateTime.startOf(today, "month") }),
  update: {
    PickedCalendarDate: ($, { date }) => $.evolve({ date }),
    RequestedCalendarMonth: ($, { month }) => $.evolve({ month }),
    PickedMonthSelect: ($, { month }) => $.evolve({ month: DateTime.setPartsUtc({ month }) }),
    PickedYearSelect: ($, { year }) => $.evolve({ month: DateTime.setPartsUtc({ year }) }),
    ClickedToday: ($) => $.evolve({ date: today, month: DateTime.startOf(today, "month") })
  },
  view: (h, model) =>
    Calendar(h, {
      props: {
        value: model.date,
        month: model.month,
        today,
        min: DateTime.makeUnsafe("2021-01-01T00:00:00Z"),
        max: DateTime.makeUnsafe("2031-12-31T00:00:00Z"),
        locale: "en-US"
      },
      onEmit: {
        Picked: ({ date }) => CalendarControlsMessage.PickedCalendarDate({ date }),
        RequestedMonth: ({ month }) => CalendarControlsMessage.RequestedCalendarMonth({ month })
      },
      view: (calendar) =>
        CalendarRoot(h, calendar).children(
          h.div.class("flex items-center gap-1").children(
            CalendarPrevious(h, calendar),
            // The selects stand in for the title, which stays for screen readers.
            CalendarHeading(h, calendar, { class: "sr-only" }),
            h.div.class("flex flex-1 justify-center gap-1").children(
              h.select.class(select).attr("aria-label", "Month")
                .value(String(DateTime.getPartUtc(calendar.months[0].month, "month")))
                .on("change", ({ value }) => CalendarControlsMessage.PickedMonthSelect({ month: Number(value) }))
                .children(
                  ...months.map((name, index) => h.option.attr("value", String(index + 1)).children(name))
                ),
              h.select.class(select).attr("aria-label", "Year")
                .value(String(DateTime.getPartUtc(calendar.months[0].month, "year")))
                .on("change", ({ value }) => CalendarControlsMessage.PickedYearSelect({ year: Number(value) }))
                .children(
                  ...years.map((year) => h.option.attr("value", String(year)).children(String(year)))
                )
            ),
            CalendarNext(h, calendar)
          ),
          CalendarGrid(h, calendar),
          h.div.class("flex items-center justify-between gap-2 border-t pt-2.5").children(
            h.span.class("text-xs text-muted-foreground tabular-nums").children(
              model.date === null ? "No date picked" : DateTime.formatIsoDateUtc(model.date)
            ),
            Button(h, { variant: "outline", size: "sm", onPress: CalendarControlsMessage.ClickedToday() }).children("Today")
          )
        )
    })
})
