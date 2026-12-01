import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Field, Slider } from "@effect/ui-kit"
import { Schema } from "effect"
import { FieldDescription, FieldLabel, FieldRoot } from "#ui/field"
import {
  SliderControl,
  SliderHeader,
  SliderIndicator,
  SliderRoot,
  SliderThumb,
  SliderTrack,
  SliderValue
} from "#ui/slider"

const FieldSliderMessage = UiSchema.TaggedEnum({ MovedSlider: { value: Schema.Number } })

export const FieldSlider = Html.component({
  name: "FieldSlider",
  model: Schema.Struct({ quality: Schema.Number }),
  message: FieldSliderMessage
}).make({
  init: () => ({ quality: 80 }),
  update: {
    MovedSlider: ($, { value }) => $.evolve({ quality: value })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-90 flex-col gap-3.5").children(
      Field(h, {
        props: { described: true },
        view: (field) =>
          FieldRoot(h, field).children(
            Slider(h, {
              props: { value: model.quality, min: 10, step: 5, disabled: field.disabled },
              onEmit: {
                Moved: ({ value }) =>
                  typeof value === "number" ? FieldSliderMessage.MovedSlider({ value }) : undefined,
                Committed: () => undefined
              },
              view: (slider) =>
                SliderRoot(h, slider).children(
                  SliderHeader(h, slider).children(
                    FieldLabel(h, field).children("Image quality"),
                    SliderValue(h, slider).children(`${model.quality}%`)
                  ),
                  SliderControl(h, slider).children(
                    SliderTrack(h, slider).children(
                      SliderIndicator(h, slider),
                      // The field's control is the thumb's range input, so the label names it.
                      SliderThumb(h, slider, { input: field.control(h.input).attr("name", "quality") })
                    )
                  )
                )
            }),
            FieldDescription(h, field).children(
              model.quality < 50 ? "Small files with visible artefacts." : "Larger files that stay sharp."
            )
          )
      })
    )
})
