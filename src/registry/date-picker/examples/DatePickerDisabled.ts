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

const DatePickerDisabledMessage = UiSchema.TaggedEnum({
  RequestedOpenDatePicker: {},
  RequestedCloseDatePicker: {},
  RequestedDatePickerMonth: { month: Schema.DateTimeUtc }
})

const today = DateTime.makeUnsafe("2026-11-26T00:00:00Z")

export const DatePickerDisabled = Html.component({
  name: "DatePickerDisabled",
  model: Schema.Struct({ month: Schema.DateTimeUtc, open: Schema.Boolean }),
  message: DatePickerDisabledMessage
}).make({
  init: () => ({ month: today, open: false }),
  update: {
    RequestedOpenDatePicker: ($) => $.evolve({ open: true }),
    RequestedCloseDatePicker: ($) => $.evolve({ open: false }),
    RequestedDatePickerMonth: ($, { month }) => $.evolve({ month })
  },
  view: (h, model) =>
    h.div.class("flex flex-wrap justify-center gap-4").children(
      DatePicker(h, {
        key: "disabled",
        props: { value: today, open: false, month: today, today, locale: "en-US", disabled: true },
        view: (datePicker) =>
          h.div.class("flex flex-col items-start gap-1.5").children(
            h.span.class("text-[13px] font-medium text-muted-foreground").children("Disabled"),
            DatePickerControl(h).children(
              DatePickerInput(h, datePicker).attr("aria-label", "Disabled date"),
              DatePickerTrigger(h, datePicker),
              DatePickerPopup(h, datePicker)
            )
          )
      }),
      // Read-only still opens, and the calendar can be browsed.
      DatePicker(h, {
        key: "read-only",
        props: {
          value: today,
          open: model.open,
          month: model.month,
          today,
          locale: "en-US",
          readOnly: true,
          sideOffset: 6
        },
        onEmit: {
          Picked: () => undefined,
          RequestedOpen: () => DatePickerDisabledMessage.RequestedOpenDatePicker(),
          RequestedClose: () => DatePickerDisabledMessage.RequestedCloseDatePicker(),
          RequestedMonth: ({ month }) => DatePickerDisabledMessage.RequestedDatePickerMonth({ month })
        },
        view: (datePicker) =>
          h.div.class("flex flex-col items-start gap-1.5").children(
            h.span.class("text-[13px] font-medium").children("Read-only"),
            DatePickerControl(h).children(
              DatePickerInput(h, datePicker).attr("aria-label", "Read-only date"),
              DatePickerTrigger(h, datePicker),
              DatePickerPopup(h, datePicker).attr("aria-label", "Read-only date").children(
                DatePickerCalendar(h, datePicker)
              )
            )
          )
      })
    )
})
