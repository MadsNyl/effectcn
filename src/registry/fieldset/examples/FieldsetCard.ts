import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Field, Fieldset } from "@effect/ui-kit"
import { Schema } from "effect"
import { FieldLabel, FieldRoot } from "#ui/field"
import { FieldsetDescription, FieldsetLegend, FieldsetRoot } from "#ui/fieldset"
import { Input } from "#ui/input"

const FieldName = Schema.Literals(["first", "last", "city", "postcode"])

const fields: ReadonlyArray<{ readonly name: typeof FieldName.Type; readonly label: string }> = [
  { name: "first", label: "First name" },
  { name: "last", label: "Last name" },
  { name: "city", label: "City" },
  { name: "postcode", label: "Postcode" }
]

const FieldsetCardMessage = UiSchema.TaggedEnum({
  UpdatedField: { name: FieldName, value: Schema.String }
})

export const FieldsetCard = Html.component({
  name: "FieldsetCard",
  model: Schema.Struct({
    first: Schema.String,
    last: Schema.String,
    city: Schema.String,
    postcode: Schema.String
  }),
  message: FieldsetCardMessage
}).make({
  init: () => ({ first: "Ada", last: "Lovelace", city: "London", postcode: "" }),
  update: {
    UpdatedField: ($, { name, value }) => $.evolve({ [name]: value })
  },
  view: (h, model) =>
    Fieldset(h, {
      view: (fieldset) =>
        FieldsetRoot(h, fieldset, { variant: "card", class: "w-full max-w-110" })
          .attr("aria-describedby", "fieldset-card-description")
          .children(
            h.div.children(
              FieldsetLegend(h, fieldset).children("Invoice recipient"),
              FieldsetDescription(h).attr("id", "fieldset-card-description").children(
                "Printed at the top of every invoice we send you."
              )
            ),
            h.div.class("grid grid-cols-2 gap-4").children(
              fields.map(({ label, name }) =>
                Field(h, {
                  key: name,
                  props: { filled: model[name] !== "" },
                  view: (field) =>
                    FieldRoot(h, field).children(
                      FieldLabel(h, field).children(label),
                      Input(h, {
                        element: field.control(h.input),
                        props: { value: model[name] },
                        onUpdate: ({ value }) => FieldsetCardMessage.UpdatedField({ name, value })
                      }).attr("name", name)
                    )
                })
              )
            )
          )
    })
})
