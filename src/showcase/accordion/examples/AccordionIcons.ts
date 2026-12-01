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

const AccordionIconsMessage = UiSchema.TaggedEnum({
  ToggledAccordion: { value: Schema.Array(Schema.String) }
})

const steps = [
  {
    id: "install",
    title: "Install the packages",
    body: "Add @effect/ui and @effect/ui-kit to the project.",
    icon: "M12 3v12m0 0l-4-4m4 4l4-4M5 21h14"
  },
  {
    id: "tokens",
    title: "Copy the tokens",
    body: "One stylesheet holds every colour, radius and shadow the components read.",
    icon: "M12 3l9 5-9 5-9-5 9-5zm-9 9l9 5 9-5M3 16l9 5 9-5"
  },
  {
    id: "ship",
    title: "Ship it",
    body: "Copy a component's stylesheet, import the kit component and draw its parts.",
    icon: "M5 13l4 4L19 7"
  }
]

export const AccordionIcons = Html.component({
  name: "AccordionIcons",
  model: Schema.Struct({ open: Schema.Array(Schema.String) }),
  message: AccordionIconsMessage
}).make({
  init: () => ({ open: ["install"] }),
  update: {
    ToggledAccordion: ($, { value }) => $.evolve({ open: value })
  },
  view: (h, model) =>
    Accordion(h, {
      props: { value: model.open },
      onEmit: { Toggled: ({ value }) => AccordionIconsMessage.ToggledAccordion({ value }) },
      view: (accordion) =>
        AccordionRoot(h, accordion, { variant: "separated", class: "max-w-md" }).children(
          steps.map((step) =>
            AccordionItem(h, {
              key: step.id,
              props: { value: step.id },
              view: (item) =>
                AccordionItemRoot(h, item).children(
                  AccordionHeader(h, item).children(
                    AccordionTrigger(h, item).children(
                      h.el("svg").attrs({
                        viewBox: "0 0 24 24",
                        fill: "none",
                        stroke: "currentColor",
                        "stroke-width": "2",
                        "stroke-linecap": "round",
                        "stroke-linejoin": "round",
                        "aria-hidden": "true"
                      }).children(h.el("path").attr("d", step.icon)),
                      step.title
                    )
                  ),
                  AccordionPanel(h, item)?.children(
                    AccordionContent(h).children(step.body)
                  )
                )
            })
          )
        )
    })
})
