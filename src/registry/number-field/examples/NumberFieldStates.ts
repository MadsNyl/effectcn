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

const NumberFieldStatesMessage = UiSchema.TaggedEnum({
  UpdatedNumberField: { value: Schema.NullOr(Schema.Number) }
})

const states = [
  { key: "disabled", label: "Disabled", props: { disabled: true } },
  { key: "readonly", label: "Read-only", props: { readOnly: true } }
] as const

export const NumberFieldStates = Html.component({
  name: "NumberFieldStates",
  model: Schema.Struct({ value: Schema.NullOr(Schema.Number) }),
  message: NumberFieldStatesMessage
}).make({
  init: () => ({ value: 12 }),
  update: {
    UpdatedNumberField: ($, { value }) => $.evolve({ value })
  },
  view: (h, model) =>
    h.div.class("flex flex-wrap items-center justify-center gap-5").children(
      states.map(({ key, label, props }) =>
        NumberField(h, {
          key,
          props: { ...props, value: model.value },
          onEmit: {
            Updated: ({ value }) => NumberFieldStatesMessage.UpdatedNumberField({ value }),
            Committed: () => undefined
          },
          view: (numberField) =>
            NumberFieldRoot(h, numberField).children(
              NumberFieldLabel(h, numberField).attr("for", `number-field-${key}`).children(label),
              NumberFieldGroup(h, numberField).children(
                NumberFieldDecrement(h, numberField),
                NumberFieldInput(h, numberField, { element: h.input.attr("id", `number-field-${key}`) }),
                NumberFieldIncrement(h, numberField)
              )
            )
        })
      )
    )
})
