import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Switch, SwitchLabel } from "#ui/switch"

const SwitchSizesMessage = UiSchema.TaggedEnum({
  ToggledSwitch: { size: Schema.String, checked: Schema.Boolean }
})

const sizes = [
  { size: "sm", label: "Small" },
  { size: "default", label: "Default" },
  { size: "lg", label: "Large" }
] as const

export const SwitchSizes = Html.component({
  name: "SwitchSizes",
  model: Schema.Struct({ on: Schema.Array(Schema.String) }),
  message: SwitchSizesMessage
}).make({
  init: () => ({ on: ["default"] }),
  update: {
    ToggledSwitch: ($, { checked, size }) =>
      $.evolve({ on: (on) => checked ? [...on, size] : on.filter((other) => other !== size) })
  },
  view: (h, model) =>
    h.div.class("flex flex-wrap items-center gap-7").children(
      // Switch is a view function, so several in one view need no key.
      sizes.map(({ label, size }) =>
        SwitchLabel(h).children(
          Switch(h, {
            size,
            props: { checked: model.on.includes(size) },
            onToggle: ({ checked }) => SwitchSizesMessage.ToggledSwitch({ size, checked })
          }),
          label
        )
      )
    )
})
