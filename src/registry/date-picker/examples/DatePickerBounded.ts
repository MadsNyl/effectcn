import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { DatePicker } from "@effect/ui-kit"
import { DateTime, Schema } from "effect"
import {
  DatePickerCalendar,
  DatePickerControl,
  DatePickerInput,
  DatePickerPopup,
  DatePickerTrigger
} from "#ui/date-picker"

const DatePickerBoundedMessage = UiSchema.TaggedEnum({
  PickedDatePickerDate: { date: Schema.NullOr(Schema.DateTimeUtc) },
  RequestedOpenDatePicker: {},
  RequestedCloseDatePicker: {},
  RequestedDatePickerMonth: { month: Schema.DateTimeUtc }
})

const today = DateTime.makeUnsafe("2026-11-26T00:00:00Z")
const lastDay = DateTime.add(today, { days: 14 })

export const DatePickerBounded = Html.component({
  name: "DatePickerBounded",
  model: Schema.Struct({
    date: Schema.NullOr(Schema.DateTimeUtc),
    month: Schema.DateTimeUtc,
    open: Schema.Boolean
  }),
  message: DatePickerBoundedMessage
}).make({
  init: () => ({ date: null, month: today, open: false }),
  update: {
    PickedDatePickerDate: ($, { date }) => $.evolve({ date }),
    RequestedOpenDatePicker: ($) => $.evolve({ open: true }),
    RequestedCloseDatePicker: ($) => $.evolve({ open: false }),
    RequestedDatePickerMonth: ($, { month }) => $.evolve({ month })
  },
  view: (h, model) =>
    DatePicker(h, {
      // A typed date outside the bounds commits nothing and the input reverts.
      props: {
        value: model.date,
        open: model.open,
        month: model.month,
        today,
        min: today,
        max: lastDay,
        locale: "en-US",
        sideOffset: 6
      },
      onEmit: {
        Picked: ({ date }) => DatePickerBoundedMessage.PickedDatePickerDate({ date }),
        RequestedOpen: () => DatePickerBoundedMessage.RequestedOpenDatePicker(),
        RequestedClose: () => DatePickerBoundedMessage.RequestedCloseDatePicker(),
        RequestedMonth: ({ month }) => DatePickerBoundedMessage.RequestedDatePickerMonth({ month })
      },
      view: (datePicker) =>
        h.div.class("flex flex-col items-center gap-3").children(
          DatePickerControl(h).children(
            DatePickerInput(h, datePicker).attr("aria-label", "Pickup date"),
            DatePickerTrigger(h, datePicker),
            DatePickerPopup(h, datePicker).attr("aria-label", "Pickup date").children(
              DatePickerCalendar(h, datePicker)
            )
          ),
          h.p.class("m-0 text-xs text-muted-foreground tabular-nums").children("Pickup is possible within the next 14 days.")
        )
    })
})
