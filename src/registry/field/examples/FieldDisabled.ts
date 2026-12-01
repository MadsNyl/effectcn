import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Field } from "@effect/ui-kit"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { FieldDescription, FieldError, FieldLabel, FieldRoot } from "#ui/field"
import { Input } from "#ui/input"

const FieldDisabledMessage = UiSchema.TaggedEnum({
  UpdatedDomain: { value: Schema.String },
  PressedLock: {}
})

export const FieldDisabled = Html.component({
  name: "FieldDisabled",
  model: Schema.Struct({ domain: Schema.String, locked: Schema.Boolean }),
  message: FieldDisabledMessage
}).make({
  init: () => ({ domain: "effect.website", locked: true }),
  update: {
    UpdatedDomain: ($, { value }) => $.evolve({ domain: value }),
    PressedLock: ($) => $.evolve({ locked: (locked) => !locked })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-90 flex-col gap-3.5").children(
      Field(h, {
        props: { disabled: model.locked, described: true, invalid: model.domain === "" },
        view: (field) =>
          FieldRoot(h, field).children(
            FieldLabel(h, field).children("Custom domain"),
            Input(h, {
              element: field.control(h.input),
              props: { value: model.domain },
              onUpdate: ({ value }) => FieldDisabledMessage.UpdatedDomain({ value })
            }).attr("name", "domain"),
            FieldDescription(h, field).children(
              field.disabled ? "Managed by your organisation." : "Point a CNAME record at this domain."
            ),
            FieldError(h, field)?.children("Enter a domain")
          )
      }),
      h.div.children(
        Button(h, { variant: "outline", size: "sm", onPress: FieldDisabledMessage.PressedLock() })
          .children(model.locked ? "Unlock field" : "Lock field")
      )
    )
})
