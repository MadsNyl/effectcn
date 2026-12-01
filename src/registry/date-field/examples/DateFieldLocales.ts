import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { DateField } from "@effect/ui-kit"
import { DateTime, Schema } from "effect"
import { DateFieldInput } from "#ui/date-field"

const DateFieldLocalesMessage = UiSchema.TaggedEnum({
  CommittedDateField: { date: Schema.NullOr(Schema.DateTimeUtc) }
})

const locales = [
  { locale: "en-US", label: "English (US)" },
  { locale: "en-GB", label: "English (UK)" },
  { locale: "de-DE", label: "German" },
  { locale: "ja-JP", label: "Japanese" }
]

export const DateFieldLocales = Html.component({
  name: "DateFieldLocales",
  model: Schema.Struct({ date: Schema.NullOr(Schema.DateTimeUtc) }),
  message: DateFieldLocalesMessage
}).make({
  init: () => ({ date: DateTime.makeUnsafe("2026-03-04T00:00:00Z") }),
  update: {
    CommittedDateField: ($, { date }) => $.evolve({ date })
  },
  view: (h, model) =>
    h.div.class("grid grid-cols-2 gap-x-4 gap-y-5").children(
      ...locales.map(({ label, locale }) =>
        DateField(h, {
          key: locale,
          props: { value: model.date, locale },
          onEmit: {
            Committed: ({ date }) => DateFieldLocalesMessage.CommittedDateField({ date })
          },
          view: (dateField) =>
            h.label.class("flex flex-col items-start gap-1.5").children(
              h.span.class("text-[13px] font-medium").children(label),
              DateFieldInput(h, dateField),
              h.span.class("text-xs text-muted-foreground").children(dateField.pattern)
            )
        })
      )
    )
})
