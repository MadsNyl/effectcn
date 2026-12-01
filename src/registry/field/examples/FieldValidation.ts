import { UiSchema, Validation } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Field, fieldValidationProps } from "@effect/ui-kit"
import { Schema } from "effect"
import { FieldDescription, FieldError, FieldLabel, FieldRoot } from "#ui/field"
import { Input } from "#ui/input"

const EmailValidation = Validation.make({
  email: {
    required: "Email is required",
    rules: [
      Validation.Rule.email("Enter an email address, such as ada@example.com"),
      Validation.Rule.endsWith("@example.com", "Use your @example.com address")
    ]
  }
}, { mode: "onChange" })

const FieldValidationMessage = UiSchema.TaggedEnum({ UpdatedEmail: { value: Schema.String } })

export const FieldValidation = Html.component({
  name: "FieldValidation",
  model: Schema.Struct({ form: EmailValidation.State }),
  message: FieldValidationMessage
}).make({
  init: () => ({ form: EmailValidation.init({ email: "" }) }),
  update: {
    UpdatedEmail: ($, { value }) =>
      $.evolve({ form: (form) => EmailValidation.change(form, "email", value) })
  },
  view: (h, model) => {
    const { email } = EmailValidation.validate(model.form).fields
    return h.div.class("flex w-full max-w-90 flex-col gap-3.5").children(
      Field(h, {
        props: { ...fieldValidationProps(email), described: true },
        view: (field) =>
          FieldRoot(h, field).children(
            FieldLabel(h, field).children("Work email"),
            Input(h, {
              element: field.control(h.input),
              props: { value: email.value },
              onUpdate: ({ value }) => FieldValidationMessage.UpdatedEmail({ value })
            }).attrs({ type: "email", name: "email", placeholder: "ada@example.com" }),
            FieldDescription(h, field).children(
              field.valid ? "This address can receive invoices." : "The result shows once you start typing."
            ),
            // `error` is undefined unless the field is invalid and enabled.
            FieldError(h, field)?.children(
              email._tag === "Invalid" ? email.errors[0] : null
            )
          )
      })
    )
  }
})
