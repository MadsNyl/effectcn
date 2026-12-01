import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Slider } from "@effect/ui-kit"
import { Schema } from "effect"
import { SliderControl, SliderIndicator, SliderRoot, SliderThumb, SliderTrack } from "#ui/slider"

const bands = ["bass", "mid", "treble"] as const

const SliderVerticalMessage = UiSchema.TaggedEnum({
  MovedSlider: { band: Schema.Literals(bands), value: Schema.Number }
})

export const SliderVertical = Html.component({
  name: "SliderVertical",
  model: Schema.Struct({ bass: Schema.Number, mid: Schema.Number, treble: Schema.Number }),
  message: SliderVerticalMessage
}).make({
  init: () => ({ bass: 70, mid: 45, treble: 60 }),
  update: {
    MovedSlider: ($, { band, value }) => $.evolve({ [band]: value })
  },
  view: (h, model) =>
    h.div.class("flex items-center gap-7").children(
      bands.map((band) =>
        h.div.class("flex flex-col items-center gap-3.5").children(
          Slider(h, {
            key: band,
            props: { value: model[band], orientation: "vertical" },
            onEmit: {
              Moved: ({ value }) =>
                typeof value === "number" ? SliderVerticalMessage.MovedSlider({ band, value }) : undefined,
              Committed: () => undefined
            },
            view: (slider) =>
              SliderRoot(h, slider).children(
                SliderControl(h, slider).children(
                  SliderTrack(h, slider).children(
                    SliderIndicator(h, slider),
                    SliderThumb(h, slider, {
                      input: h.input.attrs({ name: band, "aria-label": band })
                    })
                  )
                )
              )
          }),
          h.span.class("text-xs text-muted-foreground tabular-nums").children(`${band} ${model[band]}`)
        )
      )
    )
})
