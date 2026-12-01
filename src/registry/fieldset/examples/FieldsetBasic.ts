import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Field, Fieldset } from "@effect/ui-kit"
import { Schema } from "effect"
import { FieldLabel, FieldRoot } from "#ui/field"
import { FieldsetLegend, FieldsetRoot } from "#ui/fieldset"
import { Input } from "#ui/input"

const fields = [
  { name: "company", label: "Company", placeholder: "Effectful Technologies" },
  { name: "taxId", label: "Tax ID", placeholder: "IT 0123456789" }
] as const

const FieldsetBasicMessage = UiSchema.TaggedEnum({
  UpdatedField: { name: Schema.Literals(["company", "taxId"]), value: Schema.String }
})

export const FieldsetBasic = Html.component({
  name: "FieldsetBasic",
  model: Schema.Struct({ company: Schema.String, taxId: Schema.String }),
  message: FieldsetBasicMessage
}).make({
  init: () => ({ company: "", taxId: "" }),
  update: {
    UpdatedField: ($, { name, value }) => $.evolve({ [name]: value })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-90 flex-col gap-3.5").children(
      Fieldset(h, {
        view: (fieldset) =>
          FieldsetRoot(h, fieldset).children(
            FieldsetLegend(h, fieldset).children("Billing details"),
            fields.map(({ label, name, placeholder }) =>
              Field(h, {
                key: name,
                view: (field) =>
                  FieldRoot(h, field).children(
                    FieldLabel(h, field).children(label),
                    Input(h, {
                      element: field.control(h.input),
                      props: { value: model[name] },
                      onUpdate: ({ value }) => FieldsetBasicMessage.UpdatedField({ name, value })
                    }).attrs({ name, placeholder })
                  )
              })
            )
          )
      })
    )
})
