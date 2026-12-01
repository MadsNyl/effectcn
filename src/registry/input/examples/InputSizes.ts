import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Input } from "#ui/input"

const sizes = ["sm", "default", "lg"] as const

const InputSizesMessage = UiSchema.TaggedEnum({
  UpdatedInput: { size: Schema.Literals(sizes), value: Schema.String }
})

export const InputSizes = Html.component({
  name: "InputSizes",
  model: Schema.Struct({ sm: Schema.String, default: Schema.String, lg: Schema.String }),
  message: InputSizesMessage
}).make({
  init: () => ({ sm: "", default: "", lg: "" }),
  update: {
    UpdatedInput: ($, { size, value }) => $.evolve({ [size]: value })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-90 flex-col gap-3.5").children(
      sizes.map((size) =>
        Input(h, {
          size,
          props: { value: model[size] },
          onUpdate: ({ value }) => InputSizesMessage.UpdatedInput({ size, value })
        })
          .attrs({
            placeholder: size === "sm" ? "Small" : size === "lg" ? "Large" : "Default",
            "aria-label": `${size} input`
          })
      )
    )
})
