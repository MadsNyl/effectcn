import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Form } from "@effect/ui-kit"
import { Schema } from "effect"
import { buttonVariants } from "#ui/button"
import { FormActions, FormRoot } from "#ui/form"
import { inputVariants } from "#ui/input"

const Entries = Schema.Array(Schema.Tuple([Schema.String, Schema.String]))

const FormSubmittedValuesMessage = UiSchema.TaggedEnum({
  SubmittedForm: { entries: Entries }
})

export const FormSubmittedValues = Html.component({
  name: "FormSubmittedValues",
  model: Schema.Struct({ entries: Schema.NullOr(Entries) }),
  message: FormSubmittedValuesMessage
}).make({
  init: () => ({ entries: null }),
  update: {
    SubmittedForm: (_, { entries }) => ({ entries })
  },
  view: (h, model) =>
    // The inputs keep their own values here. Submitted carries every named
    // control: `fields` by name, and `entries` in document order.
    Form(h, {
      onEmit: { Submitted: ({ entries }) => FormSubmittedValuesMessage.SubmittedForm({ entries }) },
      view: (form) =>
        FormRoot(h, form).children(
          h.div.class("flex flex-col gap-1.5").children(
            h.label.class("text-[13px] font-medium").attr("for", "form-values-title").children("Title"),
            h.input.class(inputVariants()).attrs({ id: "form-values-title", name: "title", value: "Quarterly report" })
          ),
          h.div.class("flex flex-col gap-1.5").children(
            h.label.class("text-[13px] font-medium").attr("for", "form-values-visibility").children("Visibility"),
            h.select.class(inputVariants()).attrs({ id: "form-values-visibility", name: "visibility" }).children(
              h.option.attr("value", "private").children("Private"),
              h.option.attr("value", "team").children("Team"),
              h.option.attr("value", "public").children("Public")
            )
          ),
          h.div.class("flex flex-col gap-2").children(
            ["email", "slack"].map((channel) =>
              h.label.class("flex items-center gap-2 text-[13px]").children(
                h.input.class("size-3.5 accent-brand").attrs({ type: "checkbox", name: "notify", value: channel, checked: "" }),
                `Notify by ${channel}`
              )
            )
          ),
          FormActions(h).children(
            h.button.class(buttonVariants()).attr("type", "submit").children("Save")
          ),
          model.entries === null ? null : h.dl.class(
            "m-0 grid grid-cols-[auto_1fr] gap-x-4 gap-y-1 rounded-md border bg-muted px-3 py-2.5 font-mono text-xs [&_dd]:m-0 [&_dt]:text-muted-foreground"
          ).children(
            model.entries.flatMap(([name, value]) => [h.dt.children(name), h.dd.children(value)])
          )
        )
    })
})
