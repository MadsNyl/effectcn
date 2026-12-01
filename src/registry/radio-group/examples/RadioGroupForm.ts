import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { RadioGroup } from "@effect/ui-kit"
import { Schema } from "effect"
import { RadioGroupIndicator, RadioGroupLabel, RadioGroupLegend, RadioGroupRadio, RadioGroupRoot } from "#ui/radio-group"
import { Button } from "#ui/button"

const RadioGroupFormMessage = UiSchema.TaggedEnum({
  PickedContact: { value: Schema.String },
  SubmittedForm: { contact: Schema.NullOr(Schema.String) }
})

const contacts = [
  { value: "email", label: "Email" },
  { value: "phone", label: "Phone" },
  { value: "post", label: "Post" }
]

export const RadioGroupForm = Html.component({
  name: "RadioGroupForm",
  model: Schema.Struct({
    contact: Schema.NullOr(Schema.String),
    tried: Schema.Boolean,
    saved: Schema.NullOr(Schema.String)
  }),
  message: RadioGroupFormMessage
}).make({
  init: () => ({ contact: null, tried: false, saved: null }),
  update: {
    PickedContact: ($, { value }) => $.evolve({ contact: value }),
    SubmittedForm: ($, { contact }) => $.evolve({ tried: true, saved: contact })
  },
  view: (h, model) => {
    const invalid = model.tried && model.contact === null

    return h.form
      .class("flex flex-col items-start gap-3.5")
      // The root holds a hidden input once a radio is picked. Until then the form has no "contact" field.
      .on("submit", ({ fields }) => RadioGroupFormMessage.SubmittedForm({ contact: fields.contact ?? null }))
      .children(
        RadioGroup(h, {
          props: {
            value: model.contact,
            items: contacts.map(({ value }) => ({ value })),
            name: "contact",
            required: true,
            invalid
          },
          onEmit: { Picked: ({ value }) => RadioGroupFormMessage.PickedContact({ value }) },
          view: (radioGroup) =>
            RadioGroupRoot(h, radioGroup)
              .attrs({
                "aria-labelledby": "radio-group-contact",
                "aria-describedby": invalid ? "radio-group-contact-error" : undefined
              })
              .children(
                RadioGroupLegend(h).attr("id", "radio-group-contact").children(
                  "How should we reach you?"
                ),
                contacts.map(({ label, value }) =>
                  RadioGroupLabel(h).children(
                    RadioGroupRadio(h, radioGroup, { value }).children(RadioGroupIndicator(h, radioGroup, { value })),
                    label
                  )
                ),
                invalid
                  ? h.p.class("text-xs text-destructive").attr("id", "radio-group-contact-error").children(
                    "Pick one to continue."
                  )
                  : undefined
              )
        }),
        Button(h, { size: "sm", props: { type: "submit" } }).children("Save"),
        h.p.class("text-xs text-muted-foreground tabular-nums").children(
          model.saved === null ? "Nothing saved yet" : `Saved contact=${model.saved}`
        )
      )
  }
})
