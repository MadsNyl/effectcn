import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Field, Switch } from "@effect/ui-kit"
import { Schema } from "effect"
import { FieldContent, FieldDescription, FieldLabel, FieldRoot } from "#ui/field"

const settings = [
  { name: "mentions", label: "Mentions", description: "Email me when someone mentions me." },
  { name: "digest", label: "Weekly digest", description: "A summary of activity every Monday." }
] as const

const FieldSwitchMessage = UiSchema.TaggedEnum({
  ToggledSwitch: { name: Schema.Literals(["mentions", "digest"]), checked: Schema.Boolean }
})

export const FieldSwitch = Html.component({
  name: "FieldSwitch",
  model: Schema.Struct({ mentions: Schema.Boolean, digest: Schema.Boolean }),
  message: FieldSwitchMessage
}).make({
  init: () => ({ mentions: true, digest: false }),
  update: {
    ToggledSwitch: ($, { checked, name }) => $.evolve({ [name]: checked })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-90 flex-col gap-3.5").children(
      settings.map(({ description, label, name }) =>
        Field(h, {
          key: name,
          props: { described: true },
          view: (field) =>
            FieldRoot(h, field, { orientation: "horizontal" }).children(
              FieldContent(h).children(
                FieldLabel(h, field).children(label),
                FieldDescription(h, field).children(description)
              ),
              Switch(h, {
                props: { checked: model[name], name, disabled: field.disabled },
                onToggle: ({ checked }) => FieldSwitchMessage.ToggledSwitch({ name, checked }),
                view: (parts) =>
                  parts.root(
                    field.control(
                      h.button.class(
                        "inline-flex h-5 w-9 shrink-0 items-center rounded-full bg-input p-0.5 transition-colors duration-150 data-[checked]:bg-brand"
                      )
                    )
                  ).children(
                    parts.thumb(
                      h.span.class(
                        "size-4 rounded-full bg-background shadow-sm transition-transform duration-150 data-[checked]:translate-x-4"
                      )
                    )
                  )
              })
            )
        })
      )
    )
})
