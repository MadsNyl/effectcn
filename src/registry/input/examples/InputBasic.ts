import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Input } from "#ui/input"

const InputBasicMessage = UiSchema.TaggedEnum({ UpdatedEmail: { value: Schema.String } })

export const InputBasic = Html.component({
  name: "InputBasic",
  model: Schema.Struct({ email: Schema.String }),
  message: InputBasicMessage
}).make({
  init: () => ({ email: "" }),
  update: {
    UpdatedEmail: ($, { value }) => $.evolve({ email: value })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-90 flex-col gap-3.5").children(
      Input(h, {
        props: { value: model.email },
        onUpdate: ({ value }) => InputBasicMessage.UpdatedEmail({ value })
      })
        .attrs({ type: "email", placeholder: "Email", "aria-label": "Email" }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(
        model.email === "" ? "Nothing typed yet" : `In the Model: ${model.email}`
      )
    )
})
