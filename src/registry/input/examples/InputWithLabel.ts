import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Input } from "#ui/input"

const InputWithLabelMessage = UiSchema.TaggedEnum({ UpdatedUsername: { value: Schema.String } })

export const InputWithLabel = Html.component({
  name: "InputWithLabel",
  model: Schema.Struct({ username: Schema.String }),
  message: InputWithLabelMessage
}).make({
  init: () => ({ username: "ada" }),
  update: {
    UpdatedUsername: ($, { value }) => $.evolve({ username: value })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-90 flex-col gap-3.5").children(
      h.div.children(
        h.label.class("mb-1.5 block text-[13px] font-medium").attr("for", "input-username").children("Username"),
        Input(h, {
          props: { value: model.username },
          onUpdate: ({ value }) => InputWithLabelMessage.UpdatedUsername({ value })
        })
          .attrs({
            id: "input-username",
            name: "username",
            autocomplete: "username",
            "aria-describedby": "input-username-hint"
          }),
        h.p.class("mt-1.5 text-xs text-muted-foreground data-[invalid]:text-destructive").attr("id", "input-username-hint").children(
          `Your profile will be at effect.website/${model.username === "" ? "…" : model.username}`
        )
      )
    )
})
