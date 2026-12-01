import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { NumberField } from "@effect/ui-kit"
import { Schema } from "effect"
import {
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldRoot
} from "#ui/number-field"

const NumberFieldBasicMessage = UiSchema.TaggedEnum({
  UpdatedNumberField: { value: Schema.NullOr(Schema.Number) }
})

export const NumberFieldBasic = Html.component({
  name: "NumberFieldBasic",
  model: Schema.Struct({ quantity: Schema.NullOr(Schema.Number) }),
  message: NumberFieldBasicMessage
}).make({
  init: () => ({ quantity: 3 }),
  update: {
    UpdatedNumberField: ($, { value }) => $.evolve({ quantity: value })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-3.5").children(
      NumberField(h, {
        props: { value: model.quantity, name: "quantity" },
        onEmit: {
          Updated: ({ value }) => NumberFieldBasicMessage.UpdatedNumberField({ value }),
          Committed: () => undefined
        },
        view: (numberField) =>
          NumberFieldRoot(h, numberField).children(
            NumberFieldGroup(h, numberField).children(
              NumberFieldDecrement(h, numberField),
              NumberFieldInput(h, numberField).attr("aria-label", "Quantity"),
              NumberFieldIncrement(h, numberField)
            )
          )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(
        model.quantity === null ? "The field is empty" : `In the Model: ${model.quantity}`
      )
    )
})
