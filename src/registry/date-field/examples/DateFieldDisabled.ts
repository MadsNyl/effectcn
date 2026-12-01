import { Html } from "@effect/ui/html"
import { DateField } from "@effect/ui-kit"
import { DateTime, Schema } from "effect"
import { DateFieldInput } from "#ui/date-field"

const created = DateTime.makeUnsafe("2026-11-26T00:00:00Z")

export const DateFieldDisabled = Html.component({
  name: "DateFieldDisabled",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("flex flex-wrap justify-center gap-4").children(
      // Neither field commits, so there is no `onEmit`.
      DateField(h, {
        key: "disabled",
        props: { value: created, locale: "en-US", disabled: true },
        view: (dateField) =>
          h.label.class("flex flex-col items-start gap-1.5").children(
            h.span.class("text-[13px] font-medium text-muted-foreground").children("Disabled"),
            DateFieldInput(h, dateField)
          )
      }),
      DateField(h, {
        key: "read-only",
        props: { value: created, locale: "en-US", readOnly: true },
        view: (dateField) =>
          h.label.class("flex flex-col items-start gap-1.5").children(
            h.span.class("text-[13px] font-medium").children("Read-only"),
            DateFieldInput(h, dateField)
          )
      })
    )
})
