import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Toggle } from "#ui/toggle"

const ToggleSizesMessage = UiSchema.TaggedEnum({
  ToggledSize: { size: Schema.String, pressed: Schema.Boolean }
})

const sizes = [
  { size: "sm", label: "Small" },
  { size: "default", label: "Default" },
  { size: "lg", label: "Large" }
] as const

export const ToggleSizes = Html.component({
  name: "ToggleSizes",
  model: Schema.Struct({ pressed: Schema.Array(Schema.String) }),
  message: ToggleSizesMessage
}).make({
  init: () => ({ pressed: ["default"] }),
  update: {
    ToggledSize: ($, { pressed, size }) =>
      $.evolve({
        pressed: (current) => pressed ? [...current, size] : current.filter((other) => other !== size)
      })
  },
  view: (h, model) =>
    h.div.class("flex flex-wrap items-center gap-2.5").children(
      sizes.map(({ label, size }) =>
        Toggle(h, {
          variant: "outline",
          size,
          props: { pressed: model.pressed.includes(size) },
          onToggle: ({ pressed }) => ToggleSizesMessage.ToggledSize({ size, pressed })
        })
          .children(label)
      )
    )
})
