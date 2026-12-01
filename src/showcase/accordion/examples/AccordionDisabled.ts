import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Accordion, AccordionItem } from "@effect/ui-kit"
import { Schema } from "effect"
import {
  AccordionContent,
  AccordionHeader,
  AccordionItemRoot,
  AccordionPanel,
  AccordionRoot,
  AccordionTrigger
} from "#ui/accordion"

const AccordionDisabledMessage = UiSchema.TaggedEnum({
  ToggledAccordion: { value: Schema.Array(Schema.String) }
})

const plans = [
  { id: "free", title: "Free", body: "One project, community support and 1 GB of storage.", disabled: false },
  { id: "team", title: "Team", body: "Unlimited projects, roles and 100 GB of storage.", disabled: false },
  { id: "enterprise", title: "Enterprise (coming soon)", body: "Single sign-on and audit logs.", disabled: true }
]

export const AccordionDisabled = Html.component({
  name: "AccordionDisabled",
  model: Schema.Struct({ open: Schema.Array(Schema.String) }),
  message: AccordionDisabledMessage
}).make({
  init: () => ({ open: ["free"] }),
  update: {
    ToggledAccordion: ($, { value }) => $.evolve({ open: value })
  },
  view: (h, model) =>
    Accordion(h, {
      props: { value: model.open },
      onEmit: { Toggled: ({ value }) => AccordionDisabledMessage.ToggledAccordion({ value }) },
      view: (accordion) =>
        AccordionRoot(h, accordion, { class: "max-w-md" }).children(
          plans.map((plan) =>
            AccordionItem(h, {
              key: plan.id,
              props: { value: plan.id, disabled: plan.disabled },
              view: (item) =>
                AccordionItemRoot(h, item).children(
                  AccordionHeader(h, item).children(
                    AccordionTrigger(h, item).children(plan.title)
                  ),
                  AccordionPanel(h, item)?.children(
                    AccordionContent(h).children(plan.body)
                  )
                )
            })
          )
        )
    })
})
