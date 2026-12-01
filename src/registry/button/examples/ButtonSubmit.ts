import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Button } from "#ui/button"

const ButtonSubmitMessage = UiSchema.TaggedEnum({
  UpdatedEmail: { value: Schema.String },
  SubmittedForm: { email: Schema.String },
  PressedReset: {}
})

export const ButtonSubmit = Html.component({
  name: "ButtonSubmit",
  model: Schema.Struct({ email: Schema.String, subscribed: Schema.NullOr(Schema.String) }),
  message: ButtonSubmitMessage
}).make({
  init: () => ({ email: "", subscribed: null }),
  update: {
    UpdatedEmail: ($, { value }) => $.evolve({ email: value }),
    SubmittedForm: ($, { email }) => $.evolve({ subscribed: email }),
    PressedReset: ($) => $.evolve({ email: "", subscribed: null })
  },
  view: (h, model) =>
    h.form
      .class("flex w-full max-w-xs flex-col gap-3")
      .on("submit", ({ fields }) => ButtonSubmitMessage.SubmittedForm({ email: fields.email ?? "" }))
      .children(
        h.label.class("text-[13px] font-medium").attr("for", "button-submit-email").children("Email"),
        h.input
          .class(
            "h-8.5 w-full rounded-md border border-input bg-background px-3 text-[13px] shadow-sm placeholder:text-muted-foreground"
          )
          .attrs({
            id: "button-submit-email",
            name: "email",
            type: "email",
            required: "",
            placeholder: "you@example.com"
          })
          .value(model.email)
          .on("input", ({ value }) => ButtonSubmitMessage.UpdatedEmail({ value })),
        h.div.class("flex items-center gap-2.5").children(
          // `type` is "button" unless the props say otherwise.
          Button(h, { props: { type: "submit" } }).children("Subscribe"),
          Button(h, { variant: "ghost", onPress: ButtonSubmitMessage.PressedReset() }).children("Reset")
        ),
        h.p.class("text-xs text-muted-foreground").children(
          model.subscribed === null ? "Not subscribed" : `Subscribed ${model.subscribed}`
        )
      )
})
