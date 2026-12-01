import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Slider } from "@effect/ui-kit"
import { Schema } from "effect"
import { Button } from "#ui/button"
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

const SliderDisabledMessage = UiSchema.TaggedEnum({
  MovedSlider: { value: Schema.Number },
  PressedAutomatic: {}
})

export const SliderDisabled = Html.component({
  name: "SliderDisabled",
  model: Schema.Struct({ brightness: Schema.Number, automatic: Schema.Boolean }),
  message: SliderDisabledMessage
}).make({
  init: () => ({ brightness: 65, automatic: true }),
  update: {
    MovedSlider: ($, { value }) => $.evolve({ brightness: value }),
    PressedAutomatic: ($) => $.evolve({ automatic: (automatic) => !automatic })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-90 flex-col gap-3.5").children(
      Slider(h, {
        props: { value: model.brightness, disabled: model.automatic },
        onEmit: {
          Moved: ({ value }) =>
            typeof value === "number" ? SliderDisabledMessage.MovedSlider({ value }) : undefined,
          Committed: () => undefined
        },
        view: (slider) =>
          SliderRoot(h, slider).children(
            SliderHeader(h, slider).children(
              SliderLabel(h).attr("for", "slider-brightness").children("Brightness"),
              SliderValue(h, slider).children(`${model.brightness}%`)
            ),
            SliderControl(h, slider).children(
              SliderTrack(h, slider).children(
                SliderIndicator(h, slider),
                SliderThumb(h, slider, {
                  input: h.input.attrs({ id: "slider-brightness", name: "brightness" })
                })
              )
            )
          )
      }),
      h.div.children(
        Button(h, { variant: "outline", size: "sm", onPress: SliderDisabledMessage.PressedAutomatic() })
          .children(model.automatic ? "Adjust manually" : "Set automatically")
      )
    )
})
