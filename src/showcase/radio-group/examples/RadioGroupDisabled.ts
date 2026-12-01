import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { RadioGroup } from "@effect/ui-kit"
import { Schema } from "effect"
import { RadioGroupIndicator, RadioGroupLabel, RadioGroupRadio, RadioGroupRoot } from "#ui/radio-group"

const RadioGroupDisabledMessage = UiSchema.TaggedEnum({
  PickedShipping: { value: Schema.String },
  PickedRegion: { value: Schema.String }
})

const shipping = [
  { value: "standard", label: "Standard, 3 to 5 days" },
  { value: "express", label: "Express, next day" },
  { value: "pickup", label: "Store pickup (unavailable)", disabled: true }
]

const regions = ["Europe", "North America"]

export const RadioGroupDisabled = Html.component({
  name: "RadioGroupDisabled",
  model: Schema.Struct({ shipping: Schema.NullOr(Schema.String), region: Schema.NullOr(Schema.String) }),
  message: RadioGroupDisabledMessage
}).make({
  init: () => ({ shipping: "standard", region: "Europe" }),
  update: {
    PickedShipping: ($, { value }) => $.evolve({ shipping: value }),
    PickedRegion: ($, { value }) => $.evolve({ region: value })
  },
  view: (h, model) =>
    h.div.class("grid grid-cols-2 items-start gap-12").children(
      // The arrow keys skip a disabled radio.
      RadioGroup(h, {
        key: "shipping",
        props: {
          value: model.shipping,
          items: shipping.map(({ disabled, value }) => ({ value, disabled }))
        },
        onEmit: { Picked: ({ value }) => RadioGroupDisabledMessage.PickedShipping({ value }) },
        view: (radioGroup) =>
          RadioGroupRoot(h, radioGroup).attr("aria-label", "Shipping").children(
            shipping.map(({ label, value }) =>
              RadioGroupLabel(h).children(
                RadioGroupRadio(h, radioGroup, { value }).children(RadioGroupIndicator(h, radioGroup, { value })),
                label
              )
            )
          )
      }),
      RadioGroup(h, {
        key: "region",
        props: { value: model.region, items: regions.map((value) => ({ value })), disabled: true },
        onEmit: { Picked: ({ value }) => RadioGroupDisabledMessage.PickedRegion({ value }) },
        view: (radioGroup) =>
          RadioGroupRoot(h, radioGroup).attr("aria-label", "Region, disabled").children(
            regions.map((value) =>
              RadioGroupLabel(h).children(
                RadioGroupRadio(h, radioGroup, { value }).children(RadioGroupIndicator(h, radioGroup, { value })),
                value
              )
            )
          )
      })
    )
})
