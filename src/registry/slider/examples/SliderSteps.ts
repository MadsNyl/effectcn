import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Slider } from "@effect/ui-kit"
import { Schema } from "effect"
import { SliderControl, SliderIndicator, SliderRoot, SliderThumb, SliderTrack } from "#ui/slider"

const SliderStepsMessage = UiSchema.TaggedEnum({ MovedSlider: { value: Schema.Number } })

const sizes = [
  { value: 0, label: "XS" },
  { value: 1, label: "S" },
  { value: 2, label: "M" },
  { value: 3, label: "L" },
  { value: 4, label: "XL" }
]

export const SliderSteps = Html.component({
  name: "SliderSteps",
  model: Schema.Struct({ size: Schema.Number }),
  message: SliderStepsMessage
}).make({
  init: () => ({ size: 2 }),
  update: {
    MovedSlider: ($, { value }) => $.evolve({ size: value })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-90 flex-col gap-3.5").children(
      Slider(h, {
        props: { value: model.size, min: 0, max: 4, step: 1, largeStep: 2 },
        onEmit: {
          Moved: ({ value }) =>
            typeof value === "number" ? SliderStepsMessage.MovedSlider({ value }) : undefined,
          Committed: () => undefined
        },
        view: (slider) =>
          SliderRoot(h, slider).children(
            SliderControl(h, slider).children(
              SliderTrack(h, slider).children(
                SliderIndicator(h, slider),
                SliderThumb(h, slider, {
                  input: h.input.attrs({
                    name: "size",
                    "aria-label": "Size",
                    "aria-valuetext": sizes[model.size]?.label
                  })
                })
              )
            ),
            h.div.class("flex justify-between px-2").attr("aria-hidden", "true").children(
              sizes.map(({ label, value }) =>
                h.span.class(
                  "flex w-0 flex-col items-center gap-1 text-[11px] whitespace-nowrap text-muted-foreground tabular-nums before:h-1.5 before:w-px before:bg-input data-[active]:text-foreground"
                )
                  .attr("data-active", value === model.size ? "" : undefined)
                  .children(label)
              )
            )
          )
      })
    )
})
