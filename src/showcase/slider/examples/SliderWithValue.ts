import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Slider } from "@effect/ui-kit"
import { Schema } from "effect"
import {
  SliderControl,
  SliderHeader,
  SliderIndicator,
  SliderLabel,
  SliderRoot,
  SliderThumb,
  SliderTrack,
  SliderValue
} from "#ui/slider"

const SliderWithValueMessage = UiSchema.TaggedEnum({ MovedSlider: { value: Schema.Number } })

export const SliderWithValue = Html.component({
  name: "SliderWithValue",
  model: Schema.Struct({ temperature: Schema.Number }),
  message: SliderWithValueMessage
}).make({
  init: () => ({ temperature: 0.7 }),
  update: {
    MovedSlider: ($, { value }) => $.evolve({ temperature: value })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-90 flex-col gap-3.5").children(
      Slider(h, {
        props: { value: model.temperature, min: 0, max: 2, step: 0.1, largeStep: 0.5 },
        onEmit: {
          Moved: ({ value }) =>
            typeof value === "number" ? SliderWithValueMessage.MovedSlider({ value }) : undefined,
          Committed: () => undefined
        },
        view: (slider) =>
          SliderRoot(h, slider).children(
            SliderHeader(h, slider).children(
              SliderLabel(h).attr("for", "slider-temperature").children("Temperature"),
              SliderValue(h, slider).children(model.temperature.toFixed(1))
            ),
            SliderControl(h, slider).children(
              SliderTrack(h, slider).children(
                SliderIndicator(h, slider),
                SliderThumb(h, slider, {
                  input: h.input.attrs({ id: "slider-temperature", name: "temperature" })
                })
              )
            )
          )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(
        model.temperature < 0.5
          ? "Focused and repeatable."
          : model.temperature < 1.3
          ? "Balanced."
          : "Varied and surprising."
      )
    )
})
