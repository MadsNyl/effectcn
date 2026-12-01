import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Field } from "@effect/ui-kit"
import { Schema } from "effect"
import { FieldDescription, FieldLabel, FieldRoot } from "#ui/field"
import { Input } from "#ui/input"

const FieldBasicMessage = UiSchema.TaggedEnum({ UpdatedName: { value: Schema.String } })

export const FieldBasic = Html.component({
  name: "FieldBasic",
  model: Schema.Struct({ name: Schema.String }),
  message: FieldBasicMessage
}).make({
  init: () => ({ name: "" }),
  update: {
    UpdatedName: ($, { value }) => $.evolve({ name: value })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-90 flex-col gap-3.5").children(
      Field(h, {
        props: { described: true, filled: model.name !== "" },
        view: (field) =>
          FieldRoot(h, field).children(
            FieldLabel(h, field).children("Display name"),
            Input(h, {
              element: field.control(h.input),
              props: { value: model.name },
              onUpdate: ({ value }) => FieldBasicMessage.UpdatedName({ value })
            }).attrs({ name: "name", placeholder: "Ada Lovelace" }),
            FieldDescription(h, field).children(
              "Shown next to your comments and commits."
            )
          )
      })
    )
})
