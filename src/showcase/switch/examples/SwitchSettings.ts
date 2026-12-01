import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Switch, SwitchLabel } from "#ui/switch"

const SwitchSettingsMessage = UiSchema.TaggedEnum({
  ToggledSetting: { setting: Schema.String, checked: Schema.Boolean }
})

const settings = [
  { value: "mentions", label: "Mentions", description: "When someone mentions you in a comment." },
  { value: "digest", label: "Weekly digest", description: "A summary of your team's activity, every Monday." },
  { value: "marketing", label: "Product news", description: "New features and the occasional announcement." }
]

export const SwitchSettings = Html.component({
  name: "SwitchSettings",
  model: Schema.Struct({ enabled: Schema.Array(Schema.String) }),
  message: SwitchSettingsMessage
}).make({
  init: () => ({ enabled: ["mentions", "digest"] }),
  update: {
    ToggledSetting: ($, { checked, setting }) =>
      $.evolve({
        enabled: (enabled) =>
          checked ? [...enabled, setting] : enabled.filter((other) => other !== setting)
      })
  },
  view: (h, model) =>
    h.div.class("w-full max-w-md divide-y rounded-lg border bg-card").children(
      settings.map(({ description, label, value }) =>
        h.div.class("flex items-center justify-between gap-6 px-4 py-3.5").children(
          h.div.class("grid gap-0.5").children(
            SwitchLabel(h).attr("for", `switch-${value}`).children(label),
            h.p.class("text-[13px] text-muted-foreground").attr("id", `switch-${value}-description`).children(
              description
            )
          ),
          Switch(h, {
            props: { checked: model.enabled.includes(value) },
            onToggle: ({ checked }) => SwitchSettingsMessage.ToggledSetting({ setting: value, checked })
          }).attrs({ id: `switch-${value}`, "aria-describedby": `switch-${value}-description` })
        )
      )
    )
})
