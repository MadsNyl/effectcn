import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Slider } from "@effect/ui-kit"
import { Schema } from "effect"
import { SliderControl, SliderIndicator, SliderRoot, SliderThumb, SliderTrack } from "#ui/slider"

const SliderBasicMessage = UiSchema.TaggedEnum({
  MovedSlider: { value: Schema.Number },
  CommittedSlider: { value: Schema.Number }
})

export const SliderBasic = Html.component({
  name: "SliderBasic",
  model: Schema.Struct({ volume: Schema.Number, committed: Schema.Number }),
  message: SliderBasicMessage
}).make({
  init: () => ({ volume: 40, committed: 40 }),
  update: {
    MovedSlider: ($, { value }) => $.evolve({ volume: value }),
    CommittedSlider: ($, { value }) => $.evolve({ committed: value })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-90 flex-col gap-4").children(
      Slider(h, {
        props: { value: model.volume },
        // The events carry a number because the value prop is one.
        onEmit: {
          Moved: ({ value }) =>
            typeof value === "number" ? SliderBasicMessage.MovedSlider({ value }) : undefined,
          Committed: ({ value }) =>
            typeof value === "number" ? SliderBasicMessage.CommittedSlider({ value }) : undefined
        },
        view: (slider) =>
          SliderRoot(h, slider).children(
            SliderControl(h, slider).children(
              SliderTrack(h, slider).children(
                SliderIndicator(h, slider),
                SliderThumb(h, slider, { input: h.input.attrs({ name: "volume", "aria-label": "Volume" }) })
              )
            )
          )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(
        `Moved to ${model.volume}, committed at ${model.committed}`
      )
    )
})
