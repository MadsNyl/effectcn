import { UiSchema, Validation } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Field, fieldValidationProps } from "@effect/ui-kit"
import { Schema } from "effect"
import { FieldDescription, FieldError, FieldLabel, FieldRoot } from "#ui/field"
import { Input } from "#ui/input"

const ProjectValidation = Validation.make({
  name: {
    required: "A project needs a name",
    rules: [Validation.Rule.minLength(3), Validation.Rule.maxLength(24)]
  }
}, { mode: "onBlur" })

const FieldRequiredMessage = UiSchema.TaggedEnum({
  UpdatedName: { value: Schema.String },
  BlurredName: {}
})

export const FieldRequired = Html.component({
  name: "FieldRequired",
  model: Schema.Struct({ form: ProjectValidation.State }),
  message: FieldRequiredMessage
}).make({
  init: () => ({ form: ProjectValidation.init({ name: "" }) }),
  update: {
    UpdatedName: ($, { value }) =>
      $.evolve({ form: (form) => ProjectValidation.change(form, "name", value) }),
    BlurredName: ($) => $.evolve({ form: (form) => ProjectValidation.blur(form, "name") })
  },
  view: (h, model) => {
    const { name } = ProjectValidation.validate(model.form).fields
    return h.div.class("flex w-full max-w-90 flex-col gap-3.5").children(
      Field(h, {
        props: { ...fieldValidationProps(name), described: true },
        view: (field) =>
          FieldRoot(h, field).children(
            FieldLabel(h, field).children(
              "Project name",
              name.required ? h.span.class("ml-0.5 text-destructive").attr("aria-hidden", "true").children("*") : null
            ),
            // The field handles blur on a layer of its own, so this handler runs as well.
            Input(h, {
              element: field.control(h.input),
              props: { value: name.value },
              onUpdate: ({ value }) => FieldRequiredMessage.UpdatedName({ value })
            })
              .attrs({ name: "project", "aria-required": "true" })
              .on("blur", FieldRequiredMessage.BlurredName()),
            FieldDescription(h, field).children(
              "3 to 24 characters. Checked when you leave the field."
            ),
            FieldError(h, field)?.children(
              name._tag === "Invalid" ? name.errors[0] : null
            )
          )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children("Click into the field and Tab away to see the error.")
    )
  }
})
