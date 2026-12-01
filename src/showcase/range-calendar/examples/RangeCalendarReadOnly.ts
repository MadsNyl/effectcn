import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { RangeCalendar } from "@effect/ui-kit"
import { DateTime, Schema } from "effect"
import { RangeCalendarGrid, RangeCalendarHeader, RangeCalendarRoot } from "#ui/range-calendar"

const RangeCalendarReadOnlyMessage = UiSchema.TaggedEnum({
  RequestedCalendarMonth: { month: Schema.DateTimeUtc }
})

const today = DateTime.makeUnsafe("2026-11-26T00:00:00Z")

const sprint = {
  start: DateTime.makeUnsafe("2026-11-16T00:00:00Z"),
  end: DateTime.makeUnsafe("2026-11-27T00:00:00Z")
}

export const RangeCalendarReadOnly = Html.component({
  name: "RangeCalendarReadOnly",
  model: Schema.Struct({ month: Schema.DateTimeUtc }),
  message: RangeCalendarReadOnlyMessage
}).make({
  init: () => ({ month: today }),
  update: {
    RequestedCalendarMonth: ($, { month }) => $.evolve({ month })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-3.5").children(
      RangeCalendar(h, {
        // Read-only still browses months and takes focus; it sets no anchor.
        props: { value: sprint, month: model.month, today, readOnly: true, locale: "en-US" },
        onEmit: {
          Picked: () => undefined,
          RequestedMonth: ({ month }) => RangeCalendarReadOnlyMessage.RequestedCalendarMonth({ month })
        },
        view: (rangeCalendar) =>
          RangeCalendarRoot(h, rangeCalendar).children(
            RangeCalendarHeader(h, rangeCalendar),
            RangeCalendarGrid(h, rangeCalendar)
          )
      }),
      h.p.class("m-0 text-[13px] tabular-nums text-muted-foreground").children("Sprint 48 is locked.")
    )
})
