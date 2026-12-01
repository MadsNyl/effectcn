import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { NumberField } from "@effect/ui-kit"
import { Schema } from "effect"
import {
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldLabel,
  NumberFieldRoot
} from "#ui/number-field"

const names = ["price", "discount", "weight"] as const

const NumberFieldFormatMessage = UiSchema.TaggedEnum({
  UpdatedNumberField: { name: Schema.Literals(names), value: Schema.NullOr(Schema.Number) }
})

const fields = {
  price: {
    label: "Price",
    props: { min: 0, step: 1, smallStep: 0.01, format: { style: "currency", currency: "EUR" } }
  },
  discount: {
    label: "Discount",
    props: { min: 0, max: 1, step: 0.01, largeStep: 0.1, format: { style: "percent" } }
  },
  weight: {
    label: "Weight",
    props: { min: 0, step: 0.5, format: { style: "unit", unit: "kilogram", maximumFractionDigits: 1 } }
  }
} as const

export const NumberFieldFormat = Html.component({
  name: "NumberFieldFormat",
  model: Schema.Struct({
    price: Schema.NullOr(Schema.Number),
    discount: Schema.NullOr(Schema.Number),
    weight: Schema.NullOr(Schema.Number)
  }),
  message: NumberFieldFormatMessage
}).make({
  init: () => ({ price: 1249.5, discount: 0.15, weight: 2.5 }),
  update: {
    UpdatedNumberField: ($, { name, value }) => $.evolve({ [name]: value })
  },
  view: (h, model) =>
    h.div.class("flex flex-wrap items-start justify-center gap-5").children(
      names.map((name) =>
        NumberField(h, {
          key: name,
          // The locale is fixed so the server and the browser write the number the same way.
          props: { ...fields[name].props, value: model[name], name, locale: "en-IE" },
          onEmit: {
            Updated: ({ value }) => NumberFieldFormatMessage.UpdatedNumberField({ name, value }),
            Committed: () => undefined
          },
          view: (numberField) =>
            NumberFieldRoot(h, numberField).children(
              NumberFieldLabel(h, numberField).attr("for", `number-field-${name}`).children(
                fields[name].label
              ),
              NumberFieldGroup(h, numberField).children(
                NumberFieldDecrement(h, numberField),
                NumberFieldInput(h, numberField, { element: h.input.attr("id", `number-field-${name}`) }),
                NumberFieldIncrement(h, numberField)
              ),
              h.span.class("text-xs text-muted-foreground tabular-nums").children(`value: ${model[name] ?? "null"}`)
            )
        })
      )
    )
})
