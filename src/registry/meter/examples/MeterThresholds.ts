import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Meter } from "@effect/ui-kit"
import { Schema } from "effect"
import { MeterIndicator, MeterLabel, MeterRoot, MeterTrack, MeterValue } from "#ui/meter"

const MeterThresholdsMessage = UiSchema.TaggedEnum({ UpdatedLoad: { value: Schema.String } })

const levelOf = (load: number) => load >= 85 ? "high" as const : load >= 60 ? "medium" as const : "low" as const

export const MeterThresholds = Html.component({
  name: "MeterThresholds",
  model: Schema.Struct({ load: Schema.Number }),
  message: MeterThresholdsMessage
}).make({
  init: () => ({ load: 72 }),
  update: {
    UpdatedLoad: ($, { value }) => $.evolve({ load: Number(value) })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-sm flex-col gap-4").children(
      // The meter has no states of its own, so the level comes from the Model.
      Meter(h, {
        props: { value: model.load },
        view: (meter) =>
          MeterRoot(h, meter, { level: levelOf(model.load) }).children(
            MeterLabel(h, meter).children("CPU load"),
            MeterValue(h, meter),
            MeterTrack(h, meter).children(
              MeterIndicator(h, meter)
            )
          )
      }),
      h.input.class("w-full accent-brand").attrs({ type: "range", min: "0", max: "100", "aria-label": "Simulated load" })
        .value(String(model.load))
        .on("input", ({ value }) => MeterThresholdsMessage.UpdatedLoad({ value })),
      h.p.class("m-0 text-xs text-muted-foreground").children("Below 60 is low, from 60 medium, from 85 high.")
    )
})
