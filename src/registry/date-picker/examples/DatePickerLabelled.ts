import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { DatePicker, Field } from "@effect/ui-kit"
import { DateTime, Schema } from "effect"
import {
  DatePickerCalendar,
  DatePickerControl,
  DatePickerInput,
  DatePickerPopup,
  DatePickerTrigger
} from "#ui/date-picker"

const DatePickerLabelledMessage = UiSchema.TaggedEnum({
  PickedDatePickerDate: { date: Schema.NullOr(Schema.DateTimeUtc) },
  RequestedOpenDatePicker: {},
  RequestedCloseDatePicker: {},
  RequestedDatePickerMonth: { month: Schema.DateTimeUtc }
})

const today = DateTime.makeUnsafe("2026-11-26T00:00:00Z")

export const DatePickerLabelled = Html.component({
  name: "DatePickerLabelled",
  model: Schema.Struct({
    date: Schema.NullOr(Schema.DateTimeUtc),
    month: Schema.DateTimeUtc,
    open: Schema.Boolean
  }),
  message: DatePickerLabelledMessage
}).make({
  init: () => ({ date: null, month: today, open: false }),
  update: {
    PickedDatePickerDate: ($, { date }) => $.evolve({ date }),
    RequestedOpenDatePicker: ($) => $.evolve({ open: true }),
    RequestedCloseDatePicker: ($) => $.evolve({ open: false }),
    RequestedDatePickerMonth: ($, { month }) => $.evolve({ month })
  },
  view: (h, model) =>
    Field(h, {
      props: { invalid: model.date === null, described: true },
      view: (field) =>
        DatePicker(h, {
          props: {
            value: model.date,
            open: model.open,
            month: model.month,
            today,
            locale: "en-US",
            name: "departure",
            required: true,
            disabled: field.disabled,
            sideOffset: 6
          },
          onEmit: {
            Picked: ({ date }) => DatePickerLabelledMessage.PickedDatePickerDate({ date }),
            RequestedOpen: () => DatePickerLabelledMessage.RequestedOpenDatePicker(),
            RequestedClose: () => DatePickerLabelledMessage.RequestedCloseDatePicker(),
            RequestedMonth: ({ month }) => DatePickerLabelledMessage.RequestedDatePickerMonth({ month })
          },
          view: (datePicker) =>
            field.root(h.div.class("flex flex-col items-start gap-1.5")).children(
              // `focusWithin` writes no id, so the label points at the input itself.
              h.label.class("text-[13px] font-medium").attr("for", "date-picker-departure").children("Departure"),
              field.focusWithin(DatePickerControl(h, { class: "w-56" })).children(
                DatePickerInput(h, datePicker, {
                  element: field.member(h.input.attr("id", "date-picker-departure"))
                }),
                DatePickerTrigger(h, datePicker),
                DatePickerPopup(h, datePicker).attr("aria-label", "Departure").children(
                  DatePickerCalendar(h, datePicker)
                )
              ),
              field.description(h.p.class("m-0 text-xs text-muted-foreground")).children("Type a date or pick one from the calendar."),
              field.error(h.div.class("text-xs text-destructive"))?.children("Choose a departure date.")
            )
        })
    })
})
