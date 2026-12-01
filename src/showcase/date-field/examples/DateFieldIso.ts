import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { DateField } from "@effect/ui-kit"
import { DateTime, Schema } from "effect"
import { DateFieldInput } from "#ui/date-field"

const DateFieldIsoMessage = UiSchema.TaggedEnum({
  CommittedDateField: { date: Schema.NullOr(Schema.DateTimeUtc) }
})

export const DateFieldIso = Html.component({
  name: "DateFieldIso",
  model: Schema.Struct({ date: Schema.NullOr(Schema.DateTimeUtc) }),
  message: DateFieldIsoMessage
}).make({
  init: () => ({ date: DateTime.makeUnsafe("2026-11-26T00:00:00Z") }),
  update: {
    CommittedDateField: ($, { date }) => $.evolve({ date })
  },
  view: (h, model) =>
    DateField(h, {
      // Swedish dates are written yyyy-mm-dd. With `name`, a hidden input submits the ISO date.
      props: { value: model.date, locale: "sv-SE", name: "published" },
      onEmit: {
        Committed: ({ date }) => DateFieldIsoMessage.CommittedDateField({ date })
      },
      view: (dateField) =>
        h.div.class("flex flex-col items-center gap-3").children(
          DateFieldInput(h, dateField, { class: "font-mono" }).attr("aria-label", "Published"),
          h.p.class("m-0 font-mono text-xs text-muted-foreground tabular-nums").children(
            `published=${model.date === null ? "" : DateTime.formatIsoDateUtc(model.date)}`
          )
        )
    })
})
