import { Html } from "@effect/ui/html"
import { Meter } from "@effect/ui-kit"
import { Schema } from "effect"
import { MeterIndicator, MeterLabel, MeterRoot, MeterTrack, MeterValue } from "#ui/meter"

const stats = [
  { id: "requests", label: "Requests", used: 8200, quota: 10000, unit: "" },
  { id: "bandwidth", label: "Bandwidth", used: 38, quota: 100, unit: " GB" },
  { id: "seats", label: "Seats", used: 9, quota: 10, unit: "" }
]

export const MeterStatCard = Html.component({
  name: "MeterStatCard",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("flex w-full max-w-sm flex-col gap-5 rounded-lg border bg-card p-5 shadow-sm").children(
      h.div.children(
        h.h4.class("m-0 text-sm font-medium").children("Usage this month"),
        h.p.class("m-0 text-[13px] text-muted-foreground").children("The plan renews on the 1st.")
      ),
      stats.map((stat) =>
        Meter(h, {
          key: stat.id,
          props: {
            value: stat.used,
            max: stat.quota,
            valueText: `${stat.used.toLocaleString("en")} / ${stat.quota.toLocaleString("en")}${stat.unit}`
          },
          view: (meter) =>
            MeterRoot(h, meter, {
              size: "sm",
              level: meter.percentage >= 90 ? "high" : meter.percentage >= 75 ? "medium" : undefined
            }).children(
              MeterLabel(h, meter).children(stat.label),
              MeterValue(h, meter),
              MeterTrack(h, meter).children(
                MeterIndicator(h, meter)
              )
            )
        })
      )
    )
})
