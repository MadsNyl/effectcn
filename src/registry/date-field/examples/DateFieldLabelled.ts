import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { DateField, Field } from "@effect/ui-kit"
import { DateTime, Schema } from "effect"
import { DateFieldInput } from "#ui/date-field"

const DateFieldLabelledMessage = UiSchema.TaggedEnum({
  CommittedDateField: { date: Schema.NullOr(Schema.DateTimeUtc) }
})

const today = DateTime.makeUnsafe("2026-11-26T00:00:00Z")

const errorOf = (date: DateTime.Utc | null): string | null =>
  date === null
    ? "Enter a due date."
    : DateTime.isLessThan(date, today)
    ? "The due date can't be in the past."
    : null

export const DateFieldLabelled = Html.component({
  name: "DateFieldLabelled",
  model: Schema.Struct({ date: Schema.NullOr(Schema.DateTimeUtc) }),
  message: DateFieldLabelledMessage
}).make({
  init: () => ({ date: DateTime.makeUnsafe("2026-11-20T00:00:00Z") }),
  update: {
    CommittedDateField: ($, { date }) => $.evolve({ date })
  },
  view: (h, model) => {
    const error = errorOf(model.date)
    return Field(h, {
      props: { invalid: error !== null, described: true },
      view: (field) =>
        DateField(h, {
          props: { value: model.date, locale: "en-US", name: "due", required: true, disabled: field.disabled },
          onEmit: {
            Committed: ({ date }) => DateFieldLabelledMessage.CommittedDateField({ date })
          },
          view: (dateField) =>
            field.root(h.div.class("flex flex-col items-start gap-1.5")).children(
              field.label(h.label.class("text-[13px] font-medium")).children("Due date"),
              DateFieldInput(h, dateField, { element: field.control(h.input), class: "w-56" }),
              field.description(h.p.class("m-0 text-xs text-muted-foreground")).children("Invoices are due at the end of this day."),
              field.error(h.div.class("text-xs text-destructive"))?.children(error ?? "")
            )
        })
    })
  }
})
