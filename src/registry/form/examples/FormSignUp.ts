import { UiSchema, Validation } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Field, fieldValidationProps, Form } from "@effect/ui-kit"
import { Option, Redacted, Schema } from "effect"
import { buttonVariants } from "#ui/button"
import { FieldDescription, FieldError, FieldLabel, FieldRoot } from "#ui/field"
import { FormActions, FormRoot, FormStatus } from "#ui/form"
import { Input } from "#ui/input"

const SignUpValidation = Validation.make({
  name: { required: "Enter your name" },
  email: {
    required: "Enter your email",
    rules: [Validation.Rule.email("Enter an email address, such as ada@example.com")]
  },
  password: {
    value: Schema.Redacted(Schema.String),
    required: "Choose a password",
    rules: [[
      (password) => Redacted.value(password).length >= 8,
      "Use at least 8 characters"
    ]]
  }
})

const TextFieldName = Schema.Literals(["name", "email"])

const FormSignUpMessage = UiSchema.TaggedEnum({
  UpdatedField: { name: TextFieldName, value: Schema.String },
  UpdatedPassword: { value: Schema.Redacted(Schema.String) },
  SubmittedForm: {}
})

export const FormSignUp = Html.component({
  name: "FormSignUp",
  model: Schema.Struct({
    form: SignUpValidation.State,
    createdFor: Schema.NullOr(Schema.String)
  }),
  message: FormSignUpMessage
}).make({
  init: () => ({
    form: SignUpValidation.init({ name: "", email: "", password: Redacted.make("") }),
    createdFor: null
  }),
  update: {
    UpdatedField: ($, { name, value }) =>
      $.evolve({ form: (form) => SignUpValidation.change(form, name, value), createdFor: null }),
    UpdatedPassword: ($, { value }) =>
      $.evolve({ form: (form) => SignUpValidation.change(form, "password", value), createdFor: null }),
    // A tried submit shows every field. This runs before the render the form
    // reads, so the first field it marks invalid is the one that gets focus.
    SubmittedForm: ($) => {
      const form = SignUpValidation.submit($.model.form)
      return Option.match(SignUpValidation.validate(form).value, {
        onNone: () => ({ form, createdFor: null }),
        onSome: ({ email }) => ({ form, createdFor: email })
      })
    }
  },
  view: (h, model) => {
    const { fields } = SignUpValidation.validate(model.form)

    const text = (name: typeof TextFieldName.Type, label: string, type: string, autocomplete: string) =>
      Field(h, {
        key: name,
        props: fieldValidationProps(fields[name]),
        view: (field) =>
          FieldRoot(h, field).children(
            FieldLabel(h, field).children(label),
            Input(h, {
              element: field.control(h.input),
              props: { value: fields[name].value },
              onUpdate: ({ value }) => FormSignUpMessage.UpdatedField({ name, value })
            }).attrs({ name, type, autocomplete }),
            FieldError(h, field)?.children(
              fields[name]._tag === "Invalid" ? fields[name].errors[0] : null
            )
          )
      })

    return Form(h, {
      onEmit: () => FormSignUpMessage.SubmittedForm(),
      view: (form) =>
        FormRoot(h, form).children(
          text("name", "Name", "text", "name"),
          text("email", "Email", "email", "email"),
          Field(h, {
            key: "password",
            props: { ...fieldValidationProps(fields.password), described: true },
            view: (field) =>
              FieldRoot(h, field).children(
                FieldLabel(h, field).children("Password"),
                // No name: a secret stays out of the form's Submitted event.
                Input(h, {
                  element: field.control(h.input),
                  props: { value: Redacted.value(fields.password.value) },
                  onUpdate: ({ value }) => FormSignUpMessage.UpdatedPassword({ value: Redacted.make(value) })
                }).attrs({ type: "password", autocomplete: "new-password" }),
                FieldDescription(h, field).children("At least 8 characters."),
                FieldError(h, field)?.children(
                  fields.password._tag === "Invalid" ? fields.password.errors[0] : null
                )
              )
          }),
          FormActions(h).children(
            h.button.class(buttonVariants()).attr("type", "submit").children("Create account"),
            model.createdFor === null
              ? null
              : FormStatus(h).children(
                `Account created for ${model.createdFor}`
              )
          )
        )
    })
  }
})
