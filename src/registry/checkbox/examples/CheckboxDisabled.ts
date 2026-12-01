import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Checkbox } from "@effect/ui-kit"
import { Schema } from "effect"
import { CheckboxIndicator, CheckboxLabel, CheckboxRoot } from "#ui/checkbox"

const CheckboxDisabledMessage = UiSchema.TaggedEnum({
  ToggledCheckbox: { checked: Schema.Boolean }
})

const states = [
  { key: "disabled", label: "Disabled", props: { checked: false, disabled: true } },
  { key: "disabled-checked", label: "Disabled and checked", props: { checked: true, disabled: true } },
  { key: "read-only", label: "Read-only, still focusable", props: { checked: true, readOnly: true } }
]

export const CheckboxDisabled = Html.component({
  name: "CheckboxDisabled",
  model: Schema.Struct({ toggles: Schema.Number }),
  message: CheckboxDisabledMessage
}).make({
  init: () => ({ toggles: 0 }),
  update: {
    ToggledCheckbox: ($) => $.evolve({ toggles: (toggles) => toggles + 1 })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-start gap-3.5").children(
      states.map(({ key, label, props }) =>
        Checkbox(h, {
          key,
          props,
          onEmit: { Toggled: ({ checked }) => CheckboxDisabledMessage.ToggledCheckbox({ checked }) },
          view: (checkbox) =>
            CheckboxLabel(h).children(
              CheckboxRoot(h, checkbox).children(CheckboxIndicator(h, checkbox)),
              label
            )
        })
      ),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(`Toggled ${model.toggles} times`)
    )
})
