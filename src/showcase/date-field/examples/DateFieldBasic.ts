import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { DateField } from "@effect/ui-kit"
import { DateTime, Schema } from "effect"
import { DateFieldInput } from "#ui/date-field"

const DateFieldBasicMessage = UiSchema.TaggedEnum({
  CommittedDateField: { date: Schema.NullOr(Schema.DateTimeUtc) }
})

// The field's dates are midnight UTC, so format them in UTC.
const longDate = new Intl.DateTimeFormat("en-US", { dateStyle: "full", timeZone: "UTC" })

export const DateFieldBasic = Html.component({
  name: "DateFieldBasic",
  model: Schema.Struct({ date: Schema.NullOr(Schema.DateTimeUtc) }),
  message: DateFieldBasicMessage
}).make({
  init: () => ({ date: DateTime.makeUnsafe("2026-11-26T00:00:00Z") }),
  update: {
    CommittedDateField: ($, { date }) => $.evolve({ date })
  },
  view: (h, model) =>
    DateField(h, {
      props: { value: model.date, locale: "en-US" },
      onEmit: {
        Committed: ({ date }) => DateFieldBasicMessage.CommittedDateField({ date })
      },
      view: (dateField) =>
        h.div.class("flex flex-col items-center gap-3").children(
          DateFieldInput(h, dateField).attr("aria-label", "Date"),
          h.p.class("m-0 text-xs text-muted-foreground tabular-nums").children(
            model.date === null ? "No date" : DateTime.formatIntl(model.date, longDate)
          )
        )
    })
})
