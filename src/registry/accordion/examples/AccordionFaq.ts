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

const AccordionFaqMessage = UiSchema.TaggedEnum({
  ToggledAccordion: { value: Schema.Array(Schema.String) }
})

const questions = [
  {
    id: "accessible",
    question: "Is it accessible?",
    answer: "Yes. Each trigger is a native button inside a heading, and the open panel is a region named by it."
  },
  {
    id: "styled",
    question: "Is it styled?",
    answer: "The kit is headless: it sets the ARIA and data attributes, and the helpers in ui/accordion.ts add the classes."
  },
  {
    id: "animated",
    question: "Is it animated?",
    answer: "Yes. The panel gets its content's height as a CSS variable, so a plain transition on height opens and closes it."
  }
]

export const AccordionFaq = Html.component({
  name: "AccordionFaq",
  model: Schema.Struct({ open: Schema.Array(Schema.String) }),
  message: AccordionFaqMessage
}).make({
  init: () => ({ open: ["accessible"] }),
  update: {
    ToggledAccordion: ($, { value }) => $.evolve({ open: value })
  },
  view: (h, model) =>
    Accordion(h, {
      props: { value: model.open },
      onEmit: { Toggled: ({ value }) => AccordionFaqMessage.ToggledAccordion({ value }) },
      view: (accordion) =>
        AccordionRoot(h, accordion, { class: "max-w-md" }).children(
          questions.map((entry) =>
            AccordionItem(h, {
              key: entry.id,
              props: { value: entry.id },
              view: (item) =>
                AccordionItemRoot(h, item).children(
                  AccordionHeader(h, item).children(AccordionTrigger(h, item).children(entry.question)),
                  AccordionPanel(h, item)?.children(AccordionContent(h).children(entry.answer))
                )
            })
          )
        )
    })
})
