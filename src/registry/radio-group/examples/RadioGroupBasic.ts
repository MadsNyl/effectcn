import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { RadioGroup } from "@effect/ui-kit"
import { Schema } from "effect"
import { RadioGroupIndicator, RadioGroupLabel, RadioGroupRadio, RadioGroupRoot } from "#ui/radio-group"

const RadioGroupBasicMessage = UiSchema.TaggedEnum({ PickedDensity: { value: Schema.String } })

const densities = [
  { value: "default", label: "Default" },
  { value: "comfortable", label: "Comfortable" },
  { value: "compact", label: "Compact" }
]

export const RadioGroupBasic = Html.component({
  name: "RadioGroupBasic",
  model: Schema.Struct({ density: Schema.NullOr(Schema.String) }),
  message: RadioGroupBasicMessage
}).make({
  init: () => ({ density: "comfortable" }),
  update: {
    PickedDensity: ($, { value }) => $.evolve({ density: value })
  },
  view: (h, model) =>
    RadioGroup(h, {
      props: { value: model.density, items: densities.map(({ value }) => ({ value })) },
      onEmit: { Picked: ({ value }) => RadioGroupBasicMessage.PickedDensity({ value }) },
      view: (radioGroup) =>
        RadioGroupRoot(h, radioGroup).attr("aria-label", "Density").children(
          densities.map(({ label, value }) =>
            RadioGroupLabel(h).children(
              RadioGroupRadio(h, radioGroup, { value }).children(RadioGroupIndicator(h, radioGroup, { value })),
              label
            )
          )
        )
    })
})
