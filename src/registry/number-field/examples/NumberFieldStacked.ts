import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Field, NumberField } from "@effect/ui-kit"
import { Schema } from "effect"
import { FieldDescription, FieldError, FieldLabel } from "#ui/field"
import { NumberFieldGroup, NumberFieldInput, NumberFieldRoot, NumberFieldSteppers } from "#ui/number-field"

const NumberFieldStackedMessage = UiSchema.TaggedEnum({
  UpdatedNumberField: { value: Schema.NullOr(Schema.Number) }
})

export const NumberFieldStacked = Html.component({
  name: "NumberFieldStacked",
  model: Schema.Struct({ seats: Schema.NullOr(Schema.Number) }),
  message: NumberFieldStackedMessage
}).make({
  init: () => ({ seats: 5 }),
  update: {
    UpdatedNumberField: ($, { value }) => $.evolve({ seats: value })
  },
  view: (h, model) =>
    Field(h, {
      props: { described: true, invalid: model.seats === null },
      view: (field) =>
        NumberField(h, {
          props: { value: model.seats, min: 1, max: 50, required: true, name: "seats", disabled: field.disabled },
          onEmit: {
            Updated: ({ value }) => NumberFieldStackedMessage.UpdatedNumberField({ value }),
            Committed: () => undefined
          },
          view: (numberField) =>
            NumberFieldRoot(h, numberField, { element: field.root(h.div) }).children(
              FieldLabel(h, field).children("Seats"),
              NumberFieldGroup(h, numberField, { variant: "stacked" }).children(
                NumberFieldInput(h, numberField, { element: field.control(h.input) }),
                NumberFieldSteppers(h, numberField)
              ),
              FieldDescription(h, field).children(
                model.seats === null ? "" : `$${model.seats * 12} per month`
              ),
              FieldError(h, field)?.children("Enter how many seats you need")
            )
        })
    })
})
