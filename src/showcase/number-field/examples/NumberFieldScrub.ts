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
  NumberFieldRoot,
  NumberFieldScrubArea,
  NumberFieldScrubAreaCursor,
  NumberFieldScrubIcon
} from "#ui/number-field"

const NumberFieldScrubMessage = UiSchema.TaggedEnum({
  UpdatedNumberField: { value: Schema.NullOr(Schema.Number) }
})

export const NumberFieldScrub = Html.component({
  name: "NumberFieldScrub",
  model: Schema.Struct({ rotation: Schema.NullOr(Schema.Number) }),
  message: NumberFieldScrubMessage
}).make({
  init: () => ({ rotation: 45 }),
  update: {
    UpdatedNumberField: ($, { value }) => $.evolve({ rotation: value })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-3.5").children(
      NumberField(h, {
        props: {
          value: model.rotation,
          min: -180,
          max: 180,
          allowWheelScrub: true,
          format: { style: "unit", unit: "degree" },
          locale: "en-US",
          name: "rotation"
        },
        onEmit: {
          Updated: ({ value }) => NumberFieldScrubMessage.UpdatedNumberField({ value }),
          Committed: () => undefined
        },
        view: (numberField) =>
          NumberFieldRoot(h, numberField).children(
            NumberFieldScrubArea(h, numberField).children(
              NumberFieldLabel(h, numberField).attr("for", "number-field-rotation").children("Rotation"),
              NumberFieldScrubIcon(h),
              // Drawn only while a drag holds the pointer lock, in place of the hidden pointer.
              NumberFieldScrubAreaCursor(h, numberField)
            ),
            NumberFieldGroup(h, numberField).children(
              NumberFieldDecrement(h, numberField),
              NumberFieldInput(h, numberField, { element: h.input.attr("id", "number-field-rotation") }),
              NumberFieldIncrement(h, numberField)
            )
          )
      }),
      h.p.class("text-xs text-muted-foreground").children(
        "Drag across the label, or turn the wheel over the focused input."
      )
    )
})
