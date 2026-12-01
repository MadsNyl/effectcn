import { Html } from "@effect/ui/html"
import { Meter } from "@effect/ui-kit"
import { Schema } from "effect"
import { MeterIndicator, MeterLabel, MeterRoot, MeterTrack, MeterValue } from "#ui/meter"

const sizes = [
  { size: "sm", value: 35 },
  { size: "md", value: 60 },
  { size: "lg", value: 85 }
] as const

export const MeterSizes = Html.component({
  name: "MeterSizes",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("flex w-full max-w-sm flex-col gap-6").children(
      sizes.map(({ size, value }) =>
        Meter(h, {
          key: size,
          props: { value },
          view: (meter) =>
            MeterRoot(h, meter, { size }).children(
              MeterLabel(h, meter).children(size),
              MeterValue(h, meter),
              MeterTrack(h, meter).children(
                MeterIndicator(h, meter)
              )
            )
        })
      )
    )
})
