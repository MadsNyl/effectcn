import { UiSchema, Validation } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Field, fieldValidationProps, Form } from "@effect/ui-kit"
import { Option, Schema } from "effect"
import { buttonVariants } from "#ui/button"
import { FieldDescription, FieldError, FieldLabel, FieldRoot } from "#ui/field"
import { FormActions, FormRoot, FormStatus } from "#ui/form"
import { Input } from "#ui/input"

const ContactValidation = Validation.make({
  email: {
    required: "Enter your email",
    rules: [Validation.Rule.email("Enter an email address, such as ada@example.com")]
  },
  website: {
    rules: [Validation.Rule.url({ message: "Enter a full URL, such as https://effect.website" })]
  }
}, { mode: "onBlur" })

const FieldName = Schema.Literals(["email", "website"])

const fields = [
  { name: "email", label: "Email", type: "email", hint: "Required." },
  { name: "website", label: "Website", type: "url", hint: "Optional, checked only when filled in." }
] as const

const FormOnBlurMessage = UiSchema.TaggedEnum({
  UpdatedField: { name: FieldName, value: Schema.String },
  BlurredField: { name: FieldName },
  SubmittedForm: {}
})

export const FormOnBlur = Html.component({
  name: "FormOnBlur",
  model: Schema.Struct({ form: ContactValidation.State, saved: Schema.Boolean }),
  message: FormOnBlurMessage
}).make({
  init: () => ({ form: ContactValidation.init({ email: "", website: "" }), saved: false }),
  update: {
    UpdatedField: ($, { name, value }) =>
      $.evolve({ form: (form) => ContactValidation.change(form, name, value), saved: false }),
    BlurredField: ($, { name }) => $.evolve({ form: (form) => ContactValidation.blur(form, name) }),
    SubmittedForm: ($) => {
      const form = ContactValidation.submit($.model.form)
      return { form, saved: Option.isSome(ContactValidation.validate(form).value) }
    }
  },
  view: (h, model) => {
    const validated = ContactValidation.validate(model.form)
    return Form(h, {
      onEmit: () => FormOnBlurMessage.SubmittedForm(),
      view: (form) =>
        FormRoot(h, form).children(
          fields.map(({ hint, label, name, type }) => {
            const state = validated.fields[name]
            return Field(h, {
              key: name,
              props: { ...fieldValidationProps(state), described: true },
              view: (field) =>
                FieldRoot(h, field).children(
                  FieldLabel(h, field).children(label),
                  Input(h, {
                    element: field.control(h.input),
                    props: { value: state.value },
                    onUpdate: ({ value }) => FormOnBlurMessage.UpdatedField({ name, value })
                  })
                    .attrs({ name, type })
                    .on("blur", FormOnBlurMessage.BlurredField({ name })),
                  FieldDescription(h, field).children(hint),
                  FieldError(h, field)?.children(
                    state._tag === "Invalid" ? state.errors[0] : null
                  )
                )
            })
          }),
          FormActions(h).children(
            h.button.class(buttonVariants()).attr("type", "submit").children("Save contact"),
            model.saved ? FormStatus(h).children("Saved") : null
          )
        )
    })
  }
})
