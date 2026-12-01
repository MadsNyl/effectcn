import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Redacted, Schema } from "effect"
import { Input, InputAction, InputGroup } from "#ui/input"

const InputPasswordMessage = UiSchema.TaggedEnum({
  UpdatedPassword: { value: Schema.Redacted(Schema.String) },
  ClickedReveal: {}
})

export const InputPassword = Html.component({
  name: "InputPassword",
  model: Schema.Struct({ password: Schema.Redacted(Schema.String), revealed: Schema.Boolean }),
  message: InputPasswordMessage
}).make({
  init: () => ({ password: Redacted.make("correct horse"), revealed: false }),
  update: {
    UpdatedPassword: ($, { value }) => $.evolve({ password: value }),
    ClickedReveal: ($) => $.evolve({ revealed: (revealed) => !revealed })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-90 flex-col gap-3.5").children(
      h.div.children(
        h.label.class("mb-1.5 block text-[13px] font-medium").attr("for", "input-password").children("Password"),
        InputGroup(h).children(
          // A secret is redacted in the Model and in the message, and unwrapped only for the input.
          Input(h, {
            props: { value: Redacted.value(model.password) },
            onUpdate: ({ value }) => InputPasswordMessage.UpdatedPassword({ value: Redacted.make(value) })
          })
            .attrs({
              id: "input-password",
              type: model.revealed ? "text" : "password",
              autocomplete: "new-password"
            }),
          InputAction(h)
            .attrs({
              "aria-label": model.revealed ? "Hide password" : "Show password",
              "aria-pressed": model.revealed ? "true" : "false"
            })
            .on("click", InputPasswordMessage.ClickedReveal())
            .children(
              h.el("svg")
                .attrs({
                  viewBox: "0 0 24 24",
                  fill: "none",
                  stroke: "currentColor",
                  "stroke-width": "2",
                  "stroke-linecap": "round",
                  "stroke-linejoin": "round"
                })
                .children(
                  h.el("path").attr("d", "M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z"),
                  h.el("circle").attrs({ cx: "12", cy: "12", r: "3" }),
                  model.revealed ? null : h.el("path").attr("d", "M4 4l16 16")
                )
            )
        ),
        h.p.class("mt-1.5 text-xs text-muted-foreground data-[invalid]:text-destructive").children(`${Redacted.value(model.password).length} characters`)
      )
    )
})
