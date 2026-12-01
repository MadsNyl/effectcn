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

const AccordionCardMessage = UiSchema.TaggedEnum({
  ToggledAccordion: { value: Schema.Array(Schema.String) }
})

const settings = [
  {
    id: "profile",
    title: "Profile",
    body: ["Your name and picture are shown to everyone in the workspace.", "Your email stays private."]
  },
  {
    id: "notifications",
    title: "Notifications",
    body: ["Mentions and replies arrive by email.", "Everything else waits in the weekly digest."]
  },
  {
    id: "security",
    title: "Security",
    body: ["Two-factor sign-in is on.", "The last sign-in was from Oslo, two hours ago."]
  }
]

export const AccordionCard = Html.component({
  name: "AccordionCard",
  model: Schema.Struct({ open: Schema.Array(Schema.String) }),
  message: AccordionCardMessage
}).make({
  init: () => ({ open: ["notifications"] }),
  update: {
    ToggledAccordion: ($, { value }) => $.evolve({ open: value })
  },
  view: (h, model) =>
    Accordion(h, {
      props: { value: model.open },
      onEmit: { Toggled: ({ value }) => AccordionCardMessage.ToggledAccordion({ value }) },
      view: (accordion) =>
        AccordionRoot(h, accordion, { variant: "card", class: "max-w-md" }).children(
          settings.map((section) =>
            AccordionItem(h, {
              key: section.id,
              props: { value: section.id },
              view: (item) =>
                AccordionItemRoot(h, item).children(
                  AccordionHeader(h, item).children(
                    AccordionTrigger(h, item).children(section.title)
                  ),
                  AccordionPanel(h, item)?.children(
                    AccordionContent(h).children(
                      section.body.map((line) => h.p.children(line))
                    )
                  )
                )
            })
          )
        )
    })
})
