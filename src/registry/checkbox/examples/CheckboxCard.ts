import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Checkbox } from "@effect/ui-kit"
import { Schema } from "effect"
import { CheckboxIndicator, CheckboxRoot } from "#ui/checkbox"

const CheckboxCardMessage = UiSchema.TaggedEnum({
  ToggledAddOn: { addOn: Schema.String, checked: Schema.Boolean }
})

const addOns = [
  { value: "backups", label: "Daily backups", description: "Kept for 30 days, restored in one click." },
  { value: "analytics", label: "Analytics", description: "Traffic and conversion reports for every page." },
  { value: "support", label: "Priority support", description: "An answer within four working hours." }
]

export const CheckboxCard = Html.component({
  name: "CheckboxCard",
  model: Schema.Struct({ addOns: Schema.Array(Schema.String) }),
  message: CheckboxCardMessage
}).make({
  init: () => ({ addOns: ["backups"] }),
  update: {
    ToggledAddOn: ($, { addOn, checked }) =>
      $.evolve({
        addOns: (current) =>
          checked ? [...current, addOn] : current.filter((other) => other !== addOn)
      })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-sm flex-col gap-2.5").children(
      addOns.map(({ description, label, value }) =>
        Checkbox(h, {
          key: value,
          props: { checked: model.addOns.includes(value) },
          onEmit: {
            Toggled: ({ checked }) => CheckboxCardMessage.ToggledAddOn({ addOn: value, checked })
          },
          view: (checkbox) =>
            h.label
              .class(
                "flex cursor-pointer items-start gap-2.5 rounded-md border bg-card px-3.5 py-3 transition-colors duration-150 select-none hover:bg-accent has-[[data-checked]]:border-brand has-[[data-checked]]:bg-brand-wash"
              ).children(
              CheckboxRoot(h, checkbox).children(CheckboxIndicator(h, checkbox)),
              h.span.class("grid gap-1").children(
                h.span.class("text-[13px] leading-4 font-medium").children(label),
                h.span.class("text-[13px] text-muted-foreground").children(description)
              )
            )
        })
      )
    )
})
