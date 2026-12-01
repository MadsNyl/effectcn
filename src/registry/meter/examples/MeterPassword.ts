import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Meter } from "@effect/ui-kit"
import { Schema } from "effect"
import { MeterIndicator, MeterLabel, MeterRoot, MeterTrack, MeterValue } from "#ui/meter"

const MeterPasswordMessage = UiSchema.TaggedEnum({ UpdatedPassword: { value: Schema.String } })

const checks = [/.{8,}/, /[a-z]/, /[A-Z]/, /[0-9]/, /[^a-zA-Z0-9]/]
const names = ["Too short", "Weak", "Fair", "Good", "Strong", "Very strong"]

const scoreOf = (password: string) => checks.filter((check) => check.test(password)).length

export const MeterPassword = Html.component({
  name: "MeterPassword",
  model: Schema.Struct({ password: Schema.String }),
  message: MeterPasswordMessage
}).make({
  init: () => ({ password: "effect" }),
  update: {
    UpdatedPassword: ($, { value }) => $.evolve({ password: value })
  },
  view: (h, model) => {
    const score = scoreOf(model.password)
    return h.div.class("flex w-full max-w-xs flex-col gap-2.5").children(
      h.label.class("text-[13px] font-medium").attr("for", "meter-password").children("New password"),
      h.input
        .class("h-9 w-full rounded-md border border-input bg-background px-3 text-[13px] shadow-sm")
        .attrs({ id: "meter-password", type: "text", autocomplete: "off" })
        .value(model.password)
        .on("input", ({ value }) => MeterPasswordMessage.UpdatedPassword({ value })),
      Meter(h, {
        props: { value: score, max: checks.length, valueText: names[score]! },
        view: (meter) =>
          MeterRoot(h, meter, {
            size: "sm",
            level: score <= 2 ? "high" : score <= 3 ? "medium" : "low"
          }).children(
            MeterLabel(h, meter).children("Strength"),
            MeterValue(h, meter),
            MeterTrack(h, meter).children(
              MeterIndicator(h, meter)
            )
          )
      })
    )
  }
})
