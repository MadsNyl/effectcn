import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Slider } from "@effect/ui-kit"
import { Schema } from "effect"
import {
  SliderControl,
  SliderHeader,
  SliderIndicator,
  SliderRoot,
  SliderThumb,
  SliderTrack,
  SliderValue
} from "#ui/slider"

const SliderRangeMessage = UiSchema.TaggedEnum({
  MovedSlider: { values: Schema.Array(Schema.Number) }
})

const price = (value: number | undefined) => `$${value ?? 0}`

export const SliderRange = Html.component({
  name: "SliderRange",
  model: Schema.Struct({ price: Schema.Array(Schema.Number) }),
  message: SliderRangeMessage
}).make({
  init: () => ({ price: [120, 480] }),
  update: {
    MovedSlider: ($, { values }) => $.evolve({ price: values })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-90 flex-col gap-3.5").children(
      Slider(h, {
        props: { value: model.price, min: 0, max: 600, step: 10, minStepsBetweenValues: 4 },
        onEmit: {
          Moved: ({ value }) =>
            typeof value === "number" ? undefined : SliderRangeMessage.MovedSlider({ values: value }),
          Committed: () => undefined
        },
        view: (slider) =>
          SliderRoot(h, slider).attr("aria-label", "Price range").children(
            SliderHeader(h, slider).children(
              h.span.class("text-[13px] font-medium").children("Price"),
              SliderValue(h, slider).children(
                `${price(slider.values[0])} – ${price(slider.values[1])}`
              )
            ),
            SliderControl(h, slider).children(
              SliderTrack(h, slider).children(
                SliderIndicator(h, slider),
                // A thumb of a slider whose value is an array needs its index.
                SliderThumb(h, slider, {
                  input: h.input.attrs({ name: "min", "aria-label": "Minimum price" }),
                  index: 0
                }),
                SliderThumb(h, slider, {
                  input: h.input.attrs({ name: "max", "aria-label": "Maximum price" }),
                  index: 1
                })
              )
            )
          )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children("The thumbs stay at least $40 apart, and one pushes the other.")
    )
})
