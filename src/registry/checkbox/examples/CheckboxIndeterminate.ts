import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Checkbox } from "@effect/ui-kit"
import { Schema } from "effect"
import { CheckboxIndicator, CheckboxLabel, CheckboxRoot } from "#ui/checkbox"

const CheckboxIndeterminateMessage = UiSchema.TaggedEnum({
  ToggledAll: { checked: Schema.Boolean },
  ToggledFile: { file: Schema.String, checked: Schema.Boolean }
})

const files = ["report.pdf", "budget.xlsx", "notes.md"]

export const CheckboxIndeterminate = Html.component({
  name: "CheckboxIndeterminate",
  model: Schema.Struct({ selected: Schema.Array(Schema.String) }),
  message: CheckboxIndeterminateMessage
}).make({
  init: () => ({ selected: ["report.pdf"] }),
  update: {
    ToggledAll: ($, { checked }) => $.evolve({ selected: checked ? files : [] }),
    ToggledFile: ($, { checked, file }) =>
      $.evolve({
        selected: (selected) =>
          checked ? [...selected, file] : selected.filter((other) => other !== file)
      })
  },
  view: (h, model) => {
    const all = model.selected.length === files.length
    const some = model.selected.length > 0 && !all

    return h.div.class("flex flex-col items-start gap-3.5").children(
      // A click on a mixed checkbox emits the opposite of `checked`, here true.
      Checkbox(h, {
        key: "all",
        props: { checked: all, indeterminate: some },
        onEmit: { Toggled: ({ checked }) => CheckboxIndeterminateMessage.ToggledAll({ checked }) },
        view: (checkbox) =>
          CheckboxLabel(h).children(
            CheckboxRoot(h, checkbox).children(CheckboxIndicator(h, checkbox)),
            "Select all files"
          )
      }),
      h.div.class("flex flex-col items-start gap-2.5 pl-6").children(
        files.map((file) =>
          Checkbox(h, {
            key: file,
            props: { checked: model.selected.includes(file) },
            onEmit: {
              Toggled: ({ checked }) => CheckboxIndeterminateMessage.ToggledFile({ file, checked })
            },
            view: (checkbox) =>
              CheckboxLabel(h, { class: "font-normal" }).children(
                CheckboxRoot(h, checkbox).children(CheckboxIndicator(h, checkbox)),
                file
              )
          })
        )
      ),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(`${model.selected.length} of ${files.length} selected`)
    )
  }
})
