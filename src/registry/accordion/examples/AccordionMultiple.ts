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

const AccordionMultipleMessage = UiSchema.TaggedEnum({
  ToggledAccordion: { value: Schema.Array(Schema.String) }
})

const sections = [
  { id: "shipping", title: "Shipping", body: "Orders leave the warehouse within one working day and arrive in 3 to 5." },
  { id: "returns", title: "Returns", body: "Send anything back within 30 days. The label is in the box." },
  { id: "warranty", title: "Warranty", body: "Two years on parts and labour, from the day of delivery." }
]

export const AccordionMultiple = Html.component({
  name: "AccordionMultiple",
  model: Schema.Struct({ open: Schema.Array(Schema.String) }),
  message: AccordionMultipleMessage
}).make({
  init: () => ({ open: ["shipping", "returns"] }),
  update: {
    ToggledAccordion: ($, { value }) => $.evolve({ open: value })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-md flex-col gap-4").children(
      Accordion(h, {
        props: { value: model.open, multiple: true },
        onEmit: { Toggled: ({ value }) => AccordionMultipleMessage.ToggledAccordion({ value }) },
        view: (accordion) =>
          AccordionRoot(h, accordion, { class: "max-w-md" }).children(
            sections.map((section) =>
              AccordionItem(h, {
                key: section.id,
                props: { value: section.id },
                view: (item) =>
                  AccordionItemRoot(h, item).children(
                    AccordionHeader(h, item).children(
                      AccordionTrigger(h, item).children(section.title)
                    ),
                    AccordionPanel(h, item)?.children(
                      AccordionContent(h).children(section.body)
                    )
                  )
              })
            )
          )
      }),
      h.p.class("text-xs text-muted-foreground").children(
        model.open.length === 0 ? "Nothing open" : `Open: ${model.open.join(", ")}`
      )
    )
})
