import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { RadioGroup } from "@effect/ui-kit"
import { Schema } from "effect"
import { RadioGroupIndicator, RadioGroupLabel, RadioGroupLegend, RadioGroupRadio, RadioGroupRoot } from "#ui/radio-group"

const RadioGroupHorizontalMessage = UiSchema.TaggedEnum({ PickedSize: { value: Schema.String } })

const sizes = ["S", "M", "L", "XL"]

export const RadioGroupHorizontal = Html.component({
  name: "RadioGroupHorizontal",
  model: Schema.Struct({ size: Schema.NullOr(Schema.String) }),
  message: RadioGroupHorizontalMessage
}).make({
  init: () => ({ size: "M" }),
  update: {
    PickedSize: ($, { value }) => $.evolve({ size: value })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-start gap-3.5").children(
      RadioGroupLegend(h).attr("id", "radio-group-size").children("Size"),
      // Left and Right move and pick, as Up and Down do, whatever the layout.
      RadioGroup(h, {
        props: { value: model.size, items: sizes.map((value) => ({ value })) },
        onEmit: { Picked: ({ value }) => RadioGroupHorizontalMessage.PickedSize({ value }) },
        view: (radioGroup) =>
          RadioGroupRoot(h, radioGroup, { orientation: "horizontal" })
            .attr("aria-labelledby", "radio-group-size")
            .children(
              sizes.map((value) =>
                RadioGroupLabel(h).children(
                  RadioGroupRadio(h, radioGroup, { value }).children(RadioGroupIndicator(h, radioGroup, { value })),
                  value
                )
              )
            )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(`Size ${model.size ?? "not picked"}`)
    )
})
