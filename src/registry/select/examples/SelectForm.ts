import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Select } from "@effect/ui-kit"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { SelectIcon, SelectItem, SelectItemIndicator, SelectItemText, SelectLabel, SelectPopup, SelectPositioner, SelectTrigger, SelectValue } from "#ui/select"

const priorities = [
  { value: "low", label: "Low" },
  { value: "medium", label: "Medium" },
  { value: "high", label: "High" },
  { value: "urgent", label: "Urgent" }
]

const SelectFormMessage = UiSchema.TaggedEnum({
  RequestedOpenPriority: {},
  RequestedClosePriority: {},
  PickedPriority: { priority: Schema.NullOr(Schema.String) },
  SubmittedForm: { priority: Schema.String }
})

export const SelectForm = Html.component({
  name: "SelectForm",
  model: Schema.Struct({
    open: Schema.Boolean,
    priority: Schema.NullOr(Schema.String),
    submitted: Schema.NullOr(Schema.String)
  }),
  message: SelectFormMessage
}).make({
  init: () => ({ open: false, priority: null, submitted: null }),
  update: {
    RequestedOpenPriority: ($) => $.evolve({ open: true }),
    RequestedClosePriority: ($) => $.evolve({ open: false }),
    PickedPriority: ($, { priority }) => $.evolve({ priority }),
    SubmittedForm: ($, { priority }) => $.evolve({ submitted: priority })
  },
  view: (h, model) =>
    h.form
      .class("flex w-full max-w-90 flex-col gap-3.5")
      .on("submit", ({ fields }) => SelectFormMessage.SubmittedForm({ priority: fields.priority ?? "" }))
      .children(
        // `name` and `required` add a hidden input next to the trigger, so the form validates and submits it.
        Select(h, {
          props: {
            open: model.open,
            value: model.priority,
            items: priorities,
            placeholder: "Choose a priority",
            name: "priority",
            required: true
          },
          onEmit: {
            RequestedOpen: () => SelectFormMessage.RequestedOpenPriority(),
            RequestedClose: () => SelectFormMessage.RequestedClosePriority(),
            Picked: ({ value }) =>
              SelectFormMessage.PickedPriority({ priority: typeof value === "string" ? value : null }),
            Settled: () => undefined
          },
          view: (select) =>
            h.div.class("flex flex-col").children(
              SelectLabel(h, select).children("Priority"),
              SelectTrigger(h, select, { class: "w-full" }).children(
                SelectValue(h, select),
                SelectIcon(h, select)
              ),
              h.p.class("mt-1.5 text-xs text-muted-foreground").children("Urgent issues page the on-call engineer."),
              SelectPositioner(h, select).children(
                SelectPopup(h, select).children(
                  priorities.map(({ label, value }) =>
                    SelectItem(h, select, { value }).children(
                      SelectItemText(h, select).children(label),
                      SelectItemIndicator(h, select, { value })
                    )
                  )
                )
              )
            )
        }),
        h.div.class("flex flex-wrap items-center gap-2.5").children(
          Button(h, { props: { type: "submit" } }).children("Create issue"),
          h.p.class("text-xs text-muted-foreground tabular-nums").children(
            model.submitted === null ? "Nothing submitted yet" : `Submitted priority=${model.submitted}`
          )
        )
      )
})
