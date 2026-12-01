import { Command, UiSchema, Validation } from "@effect/ui"
import { Html, HtmlCommand } from "@effect/ui/html"
import { Field, fieldValidationProps, Form } from "@effect/ui-kit"
import { Effect, Option, Schema } from "effect"
import { buttonVariants } from "#ui/button"
import { FieldDescription, FieldError, FieldLabel, FieldRoot } from "#ui/field"
import { FormActions, FormRoot, FormStatus } from "#ui/form"
import { Input } from "#ui/input"

const WorkspaceValidation = Validation.make({
  slug: {
    required: "Pick a workspace URL",
    rules: [
      Validation.Rule.minLength(3),
      Validation.Rule.pattern(/^[a-z0-9-]+$/, "Use lowercase letters, digits and dashes")
    ]
  }
})

const FormServerErrorMessage = UiSchema.TaggedEnum({
  UpdatedSlug: { value: Schema.String },
  SubmittedForm: {},
  SucceededCreateWorkspace: { slug: Schema.String },
  FailedCreateWorkspace: { message: Schema.String }
})

const taken = ["effect", "acme", "admin"]

// Stands in for the server. A real one is a Command.Service whose Layer calls the API.
const CreateWorkspace = Command.make(
  "CreateWorkspace",
  { args: { slug: Schema.String } },
  ({ slug }) =>
    Effect.sleep("700 millis").pipe(
      Effect.as(
        taken.includes(slug)
          ? FormServerErrorMessage.FailedCreateWorkspace({ message: `"${slug}" is already taken` })
          : FormServerErrorMessage.SucceededCreateWorkspace({ slug })
      )
    )
)

const SlugInput = Html.ref("SlugInput", "input")

export const FormServerError = Html.component({
  name: "FormServerError",
  model: Schema.Struct({
    form: WorkspaceValidation.State,
    submitting: Schema.Boolean,
    created: Schema.NullOr(Schema.String)
  }),
  message: FormServerErrorMessage
}).make({
  init: () => ({ form: WorkspaceValidation.init({ slug: "effect" }), submitting: false, created: null }),
  update: {
    UpdatedSlug: ($, { value }) =>
      $.model.submitting
        ? $.model
        : $.evolve({ form: (form) => WorkspaceValidation.change(form, "slug", value), created: null }),
    SubmittedForm: ($) => {
      const form = WorkspaceValidation.submit($.model.form)
      return Option.match(WorkspaceValidation.validate(form).value, {
        onNone: () => $.evolve({ form }),
        onSome: ({ slug }) =>
          $.model.submitting
            ? $.model
            : $.evolve({ form, submitting: true, created: null }).run(CreateWorkspace.make({ slug }))
      })
    },
    SucceededCreateWorkspace: ($, { slug }) => $.evolve({ submitting: false, created: slug }),
    // The form only focuses errors known at the render after a submit, so a
    // server's error is focused here. It stays on the field until the field changes.
    FailedCreateWorkspace: ($, { message }) =>
      $.evolve({
        submitting: false,
        form: (form) => WorkspaceValidation.reject(form, { slug: [message] })
      }).run(HtmlCommand.Focus.make({ ref: SlugInput }).pipe(Command.asNoop))
  },
  view: (h, model) => {
    const { slug } = WorkspaceValidation.validate(model.form).fields
    return Form(h, {
      onEmit: () => FormServerErrorMessage.SubmittedForm(),
      view: (form) =>
        FormRoot(h, form).children(
          Field(h, {
            props: { ...fieldValidationProps(slug), described: true },
            view: (field) =>
              FieldRoot(h, field).children(
                FieldLabel(h, field).children("Workspace URL"),
                Input(h, {
                  element: field.control(h.input),
                  props: { value: slug.value },
                  onUpdate: ({ value }) => FormServerErrorMessage.UpdatedSlug({ value })
                })
                  .ref(SlugInput)
                  .attrs({ name: "slug", readonly: model.submitting ? "" : undefined }),
                FieldDescription(h, field).children(
                  "The server refuses effect, acme and admin."
                ),
                FieldError(h, field)?.children(
                  slug._tag === "Invalid" ? slug.errors[0] : null
                )
              )
          }),
          FormActions(h).children(
            h.button.class(buttonVariants({ class: "aria-disabled:opacity-60" }))
              .attrs({ type: "submit", "aria-disabled": model.submitting ? "true" : undefined })
              .children(model.submitting ? "Creating…" : "Create workspace"),
            model.created === null
              ? null
              : FormStatus(h).children(
                `Created ${model.created}.effect.website`
              )
          )
        )
    })
  }
})
