import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Switch, SwitchLabel } from "#ui/switch"

const SwitchDisabledMessage = UiSchema.TaggedEnum({ ToggledSwitch: { checked: Schema.Boolean } })

const states = [
  { label: "Disabled", props: { checked: false, disabled: true } },
  { label: "Disabled and on", props: { checked: true, disabled: true } },
  { label: "Read-only, still focusable", props: { checked: true, readOnly: true } }
]

export const SwitchDisabled = Html.component({
  name: "SwitchDisabled",
  model: Schema.Struct({ toggles: Schema.Number }),
  message: SwitchDisabledMessage
}).make({
  init: () => ({ toggles: 0 }),
  update: {
    ToggledSwitch: ($) => $.evolve({ toggles: (toggles) => toggles + 1 })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-start gap-3.5").children(
      states.map(({ label, props }) =>
        SwitchLabel(h).children(
          Switch(h, {
            props,
            onToggle: ({ checked }) => SwitchDisabledMessage.ToggledSwitch({ checked })
          }),
          label
        )
      ),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(`Toggled ${model.toggles} times`)
    )
})
