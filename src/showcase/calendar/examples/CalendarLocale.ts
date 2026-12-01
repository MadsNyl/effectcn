import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Calendar } from "@effect/ui-kit"
import { DateTime, Schema } from "effect"
import { Button } from "#ui/button"
import { CalendarGrid, CalendarHeader, CalendarRoot } from "#ui/calendar"

const Locale = Schema.Literals(["en-US", "de-DE", "fr-FR", "ja-JP", "pt-BR"])
const WeekStart = Schema.Literals(["locale", "sunday", "monday"])

const CalendarLocaleMessage = UiSchema.TaggedEnum({
  PickedCalendarDate: { date: Schema.DateTimeUtc },
  RequestedCalendarMonth: { month: Schema.DateTimeUtc },
  PickedLocale: { locale: Locale },
  PickedWeekStart: { weekStart: WeekStart }
})

const today = DateTime.makeUnsafe("2026-11-26T00:00:00Z")

const weekStarts = [
  { value: "locale", label: "Locale default" },
  { value: "sunday", label: "Sunday" },
  { value: "monday", label: "Monday" }
] as const

export const CalendarLocale = Html.component({
  name: "CalendarLocale",
  model: Schema.Struct({
    date: Schema.NullOr(Schema.DateTimeUtc),
    month: Schema.DateTimeUtc,
    locale: Locale,
    weekStart: WeekStart
  }),
  message: CalendarLocaleMessage
}).make({
  init: () => ({ date: today, month: today, locale: "de-DE", weekStart: "locale" }),
  update: {
    PickedCalendarDate: ($, { date }) => $.evolve({ date }),
    RequestedCalendarMonth: ($, { month }) => $.evolve({ month }),
    PickedLocale: ($, { locale }) => $.evolve({ locale }),
    PickedWeekStart: ($, { weekStart }) => $.evolve({ weekStart })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-3.5").children(
      h.div.class("flex flex-wrap items-center justify-center gap-1").children(
        ...Locale.literals.map((locale) =>
          Button(h, {
            size: "sm",
            variant: model.locale === locale ? "secondary" : "ghost",
            onPress: CalendarLocaleMessage.PickedLocale({ locale })
          }).attr("aria-pressed", model.locale === locale ? "true" : "false").children(locale)
        )
      ),
      Calendar(h, {
        props: {
          value: model.date,
          month: model.month,
          today,
          locale: model.locale,
          // Left out, the week starts where the locale says it does.
          ...(model.weekStart === "locale" ? {} : { firstDayOfWeek: model.weekStart === "sunday" ? 0 : 1 })
        },
        onEmit: {
          Picked: ({ date }) => CalendarLocaleMessage.PickedCalendarDate({ date }),
          RequestedMonth: ({ month }) => CalendarLocaleMessage.RequestedCalendarMonth({ month })
        },
        view: (calendar) =>
          CalendarRoot(h, calendar).children(
            CalendarHeader(h, calendar),
            CalendarGrid(h, calendar)
          )
      }),
      h.div.class("flex flex-wrap items-center justify-center gap-1").children(
        h.span.class("me-1.5 text-xs text-muted-foreground tabular-nums").children("Week starts on"),
        ...weekStarts.map(({ label, value }) =>
          Button(h, {
            size: "sm",
            variant: model.weekStart === value ? "secondary" : "ghost",
            onPress: CalendarLocaleMessage.PickedWeekStart({ weekStart: value })
          }).attr("aria-pressed", model.weekStart === value ? "true" : "false").children(label)
        )
      )
    )
})
