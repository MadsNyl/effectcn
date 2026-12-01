import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Checkbox } from "@effect/ui-kit"
import { Schema } from "effect"
import { CheckboxIndicator, CheckboxLabel, CheckboxRoot } from "#ui/checkbox"
import { Button } from "#ui/button"

const CheckboxFormMessage = UiSchema.TaggedEnum({
  ToggledTerms: { checked: Schema.Boolean },
  ToggledNewsletter: { checked: Schema.Boolean },
  SubmittedForm: { fields: Schema.Record(Schema.String, Schema.String) }
})

export const CheckboxForm = Html.component({
  name: "CheckboxForm",
  model: Schema.Struct({
    terms: Schema.Boolean,
    newsletter: Schema.Boolean,
    submitted: Schema.NullOr(Schema.String)
  }),
  message: CheckboxFormMessage
}).make({
  init: () => ({ terms: false, newsletter: true, submitted: null }),
  update: {
    ToggledTerms: ($, { checked }) => $.evolve({ terms: checked }),
    ToggledNewsletter: ($, { checked }) => $.evolve({ newsletter: checked }),
    SubmittedForm: ($, { fields }) => $.evolve({ submitted: JSON.stringify(fields) })
  },
  view: (h, model) =>
    h.form
      .class("flex flex-col items-start gap-3.5")
      .on("submit", ({ fields }) => CheckboxFormMessage.SubmittedForm({ fields }))
      .children(
        Checkbox(h, {
          key: "terms",
          props: { checked: model.terms, name: "terms", required: true },
          onEmit: { Toggled: ({ checked }) => CheckboxFormMessage.ToggledTerms({ checked }) },
          view: (checkbox) =>
            CheckboxLabel(h).children(
              CheckboxRoot(h, checkbox).children(CheckboxIndicator(h, checkbox)),
              "I accept the terms"
            )
        }),
        // An unticked checkbox submits nothing unless it has an uncheckedValue.
        Checkbox(h, {
          key: "newsletter",
          props: { checked: model.newsletter, name: "newsletter", value: "yes", uncheckedValue: "no" },
          onEmit: { Toggled: ({ checked }) => CheckboxFormMessage.ToggledNewsletter({ checked }) },
          view: (checkbox) =>
            CheckboxLabel(h).children(
              CheckboxRoot(h, checkbox).children(CheckboxIndicator(h, checkbox)),
              "Send me the newsletter"
            )
        }),
        // `required` doesn't block the submit, so the button waits for the terms.
        Button(h, { size: "sm", props: { type: "submit", disabled: !model.terms } })
          .children("Create account"),
        h.p.class("text-xs text-muted-foreground tabular-nums").children(
          model.submitted === null ? "Nothing submitted yet" : `Submitted ${model.submitted}`
        )
      )
})
