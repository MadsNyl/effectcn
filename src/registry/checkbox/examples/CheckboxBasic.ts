import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Checkbox } from "@effect/ui-kit"
import { Schema } from "effect"
import { CheckboxIndicator, CheckboxLabel, CheckboxRoot } from "#ui/checkbox"

const CheckboxBasicMessage = UiSchema.TaggedEnum({ ToggledTerms: { checked: Schema.Boolean } })

export const CheckboxBasic = Html.component({
  name: "CheckboxBasic",
  model: Schema.Struct({ terms: Schema.Boolean }),
  message: CheckboxBasicMessage
}).make({
  init: () => ({ terms: false }),
  update: {
    ToggledTerms: ($, { checked }) => $.evolve({ terms: checked })
  },
  view: (h, model) =>
    Checkbox(h, {
      props: { checked: model.terms },
      onEmit: { Toggled: ({ checked }) => CheckboxBasicMessage.ToggledTerms({ checked }) },
      view: (checkbox) =>
        CheckboxLabel(h).children(
          CheckboxRoot(h, checkbox).children(CheckboxIndicator(h, checkbox)),
          "Accept terms and conditions"
        )
    })
})
