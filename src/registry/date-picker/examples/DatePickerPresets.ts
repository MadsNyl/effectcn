import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { DatePicker } from "@effect/ui-kit"
import { DateTime, Schema } from "effect"
import { Button } from "#ui/button"
import {
  DatePickerCalendar,
  DatePickerControl,
  DatePickerInput,
  DatePickerPopup,
  DatePickerTrigger
} from "#ui/date-picker"

const DatePickerPresetsMessage = UiSchema.TaggedEnum({
  PickedDatePickerDate: { date: Schema.NullOr(Schema.DateTimeUtc) },
  RequestedOpenDatePicker: {},
  RequestedCloseDatePicker: {},
  RequestedDatePickerMonth: { month: Schema.DateTimeUtc },
  ClickedPreset: { days: Schema.Number }
})

const today = DateTime.makeUnsafe("2026-11-26T00:00:00Z")

const presets = [
  { label: "Today", days: 0 },
  { label: "Tomorrow", days: 1 },
  { label: "In 3 days", days: 3 },
  { label: "In a week", days: 7 },
  { label: "In a month", days: 30 }
]

export const DatePickerPresets = Html.component({
  name: "DatePickerPresets",
  model: Schema.Struct({
    date: Schema.NullOr(Schema.DateTimeUtc),
    month: Schema.DateTimeUtc,
    open: Schema.Boolean
  }),
  message: DatePickerPresetsMessage
}).make({
  init: () => ({ date: null, month: today, open: false }),
  update: {
    PickedDatePickerDate: ($, { date }) => $.evolve({ date }),
    RequestedOpenDatePicker: ($) => $.evolve({ open: true }),
    RequestedCloseDatePicker: ($) => $.evolve({ open: false }),
    RequestedDatePickerMonth: ($, { month }) => $.evolve({ month }),
    ClickedPreset: ($, { days }) => {
      const date = DateTime.add(today, { days })
      return $.evolve({ date, month: DateTime.startOf(date, "month"), open: false })
    }
  },
  view: (h, model) =>
    DatePicker(h, {
      props: {
        value: model.date,
        open: model.open,
        month: model.month,
        today,
        min: today,
        locale: "en-US",
        sideOffset: 6
      },
      onEmit: {
        Picked: ({ date }) => DatePickerPresetsMessage.PickedDatePickerDate({ date }),
        RequestedOpen: () => DatePickerPresetsMessage.RequestedOpenDatePicker(),
        RequestedClose: () => DatePickerPresetsMessage.RequestedCloseDatePicker(),
        RequestedMonth: ({ month }) => DatePickerPresetsMessage.RequestedDatePickerMonth({ month })
      },
      view: (datePicker) =>
        DatePickerControl(h).children(
          DatePickerInput(h, datePicker).attr("aria-label", "Remind me on"),
          DatePickerTrigger(h, datePicker),
          DatePickerPopup(h, datePicker).attr("aria-label", "Remind me on").children(
            h.div.class("flex min-w-28 flex-col gap-0.5 border-e pe-3").children(
              ...presets.map(({ days, label }) =>
                Button(h, {
                  variant: "ghost",
                  size: "sm",
                  class: "justify-start",
                  onPress: DatePickerPresetsMessage.ClickedPreset({ days })
                }).children(label)
              )
            ),
            DatePickerCalendar(h, datePicker)
          )
        )
    })
})
