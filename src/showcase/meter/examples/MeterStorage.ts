import { Html } from "@effect/ui/html"
import { Meter } from "@effect/ui-kit"
import { Schema } from "effect"
import { MeterIndicator, MeterLabel, MeterRoot, MeterTrack, MeterValue } from "#ui/meter"

export const MeterStorage = Html.component({
  name: "MeterStorage",
  model: Schema.Struct({ used: Schema.Number, quota: Schema.Number }),
  message: Schema.Never
}).make({
  init: () => ({ used: 12, quota: 16 }),
  update: ($) => $.model,
  view: (h, model) =>
    h.div.class("flex w-full max-w-sm flex-col gap-4").children(
      Meter(h, {
        props: { value: model.used, max: model.quota, valueText: `${model.used} of ${model.quota} GB` },
        view: (meter) =>
          MeterRoot(h, meter).children(
            MeterLabel(h, meter).children("Storage"),
            MeterValue(h, meter),
            MeterTrack(h, meter).children(
              MeterIndicator(h, meter)
            )
          )
      })
    )
})
