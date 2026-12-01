import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { DateField } from "@effect/ui-kit"
import { DateTime, Schema } from "effect"
import { DateFieldInput } from "#ui/date-field"

const DateFieldSizesMessage = UiSchema.TaggedEnum({
  CommittedDateField: { date: Schema.NullOr(Schema.DateTimeUtc) }
})

const sizes = ["sm", "default", "lg"] as const

export const DateFieldSizes = Html.component({
  name: "DateFieldSizes",
  model: Schema.Struct({ date: Schema.NullOr(Schema.DateTimeUtc) }),
  message: DateFieldSizesMessage
}).make({
  init: () => ({ date: DateTime.makeUnsafe("2026-11-26T00:00:00Z") }),
  update: {
    CommittedDateField: ($, { date }) => $.evolve({ date })
  },
  view: (h, model) =>
    h.div.class("flex flex-wrap items-center justify-center gap-3").children(
      ...sizes.map((size) =>
        DateField(h, {
          key: size,
          props: { value: model.date, locale: "en-US" },
          onEmit: {
            Committed: ({ date }) => DateFieldSizesMessage.CommittedDateField({ date })
          },
          view: (dateField) => DateFieldInput(h, dateField, { size }).attr("aria-label", `Date, ${size}`)
        })
      )
    )
})
