import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { RadioGroup } from "@effect/ui-kit"
import { Schema } from "effect"
import { RadioGroupIndicator, RadioGroupRadio, RadioGroupRoot } from "#ui/radio-group"

const RadioGroupCardsMessage = UiSchema.TaggedEnum({ PickedPlan: { value: Schema.String } })

const plans = [
  { value: "hobby", label: "Hobby", price: "$0", description: "One project, community support." },
  { value: "pro", label: "Pro", price: "$20", description: "Unlimited projects and previews." },
  { value: "team", label: "Team", price: "$60", description: "Roles, audit log and SSO." }
]

export const RadioGroupCards = Html.component({
  name: "RadioGroupCards",
  model: Schema.Struct({ plan: Schema.NullOr(Schema.String) }),
  message: RadioGroupCardsMessage
}).make({
  init: () => ({ plan: "pro" }),
  update: {
    PickedPlan: ($, { value }) => $.evolve({ plan: value })
  },
  view: (h, model) =>
    RadioGroup(h, {
      props: { value: model.plan, items: plans.map(({ value }) => ({ value })) },
      onEmit: { Picked: ({ value }) => RadioGroupCardsMessage.PickedPlan({ value }) },
      view: (radioGroup) =>
        RadioGroupRoot(h, radioGroup, { class: "w-full max-w-sm" })
          .attr("aria-label", "Plan")
          .children(
            plans.map(({ description, label, price, value }) =>
              h.label
                .class(
                  "flex cursor-pointer items-start gap-2.5 rounded-md border bg-card px-3.5 py-3 text-[13px] transition-colors duration-150 select-none hover:bg-accent has-[[data-checked]]:border-brand has-[[data-checked]]:bg-brand-wash"
                ).children(
                RadioGroupRadio(h, radioGroup, { value }).children(RadioGroupIndicator(h, radioGroup, { value })),
                h.span.class("grid flex-1 gap-0.5").children(
                  h.span.class("leading-4 font-medium").children(label),
                  h.span.class("text-muted-foreground").children(description)
                ),
                h.span.class("leading-4 font-medium tabular-nums").children(price)
              )
            )
          )
    })
})
