import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Input } from "#ui/input"

const InputStatesMessage = UiSchema.TaggedEnum({ UpdatedEmail: { value: Schema.String } })

const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)

export const InputStates = Html.component({
  name: "InputStates",
  model: Schema.Struct({ email: Schema.String }),
  message: InputStatesMessage
}).make({
  init: () => ({ email: "ada@example" }),
  update: {
    UpdatedEmail: ($, { value }) => $.evolve({ email: value })
  },
  view: (h, model) => {
    const invalid = !isEmail(model.email)
    return h.div.class("flex w-full max-w-90 flex-col gap-3.5").children(
      h.div.children(
        h.label.class("mb-1.5 block text-[13px] font-medium").attr("for", "input-states-disabled").children("Disabled"),
        Input(h, { props: { value: "ada@example.com", disabled: true } })
          .attr("id", "input-states-disabled")
      ),
      h.div.children(
        h.label.class("mb-1.5 block text-[13px] font-medium").attr("for", "input-states-readonly").children("Read-only"),
        Input(h, { props: { value: "org_2f9c41" } })
          .attrs({ id: "input-states-readonly", readonly: "" })
      ),
      h.div.children(
        h.label.class("mb-1.5 block text-[13px] font-medium").attr("for", "input-states-invalid").children("Invalid"),
        Input(h, {
          props: { value: model.email },
          onUpdate: ({ value }) => InputStatesMessage.UpdatedEmail({ value })
        })
          .attrs({
            id: "input-states-invalid",
            type: "email",
            "aria-invalid": invalid ? "true" : undefined,
            "aria-describedby": "input-states-hint"
          }),
        h.p.class("mt-1.5 text-xs text-muted-foreground data-[invalid]:text-destructive")
          .attrs({ id: "input-states-hint", "data-invalid": invalid ? "" : undefined })
          .children(invalid ? "Enter an email address, such as ada@example.com" : "Looks good")
      )
    )
  }
})
