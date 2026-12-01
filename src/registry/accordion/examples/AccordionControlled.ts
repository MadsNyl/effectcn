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
import { Button } from "#ui/button"

const AccordionControlledMessage = UiSchema.TaggedEnum({
  ToggledAccordion: { value: Schema.Array(Schema.String) },
  ClickedExpandAll: {},
  ClickedCollapseAll: {}
})

const releases = [
  { id: "0.3", title: "Version 0.3", body: "Scroll areas, meters and an accordion that numbers its own items." },
  { id: "0.2", title: "Version 0.2", body: "Popups moved to the top layer, and every transition got a data attribute." },
  { id: "0.1", title: "Version 0.1", body: "The first release: buttons, switches and dialogs." }
]

export const AccordionControlled = Html.component({
  name: "AccordionControlled",
  model: Schema.Struct({ open: Schema.Array(Schema.String) }),
  message: AccordionControlledMessage
}).make({
  init: () => ({ open: ["0.3"] }),
  update: {
    ToggledAccordion: ($, { value }) => $.evolve({ open: value }),
    ClickedExpandAll: ($) => $.evolve({ open: releases.map((release) => release.id) }),
    ClickedCollapseAll: ($) => $.evolve({ open: [] })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-md flex-col gap-4").children(
      h.div.class("flex flex-wrap items-center gap-2").children(
        Button(h, { variant: "outline", size: "sm", onPress: AccordionControlledMessage.ClickedExpandAll() })
          .children("Expand all"),
        Button(h, { variant: "outline", size: "sm", onPress: AccordionControlledMessage.ClickedCollapseAll() })
          .children("Collapse all")
      ),
      Accordion(h, {
        props: { value: model.open, multiple: true },
        onEmit: { Toggled: ({ value }) => AccordionControlledMessage.ToggledAccordion({ value }) },
        view: (accordion) =>
          AccordionRoot(h, accordion, { class: "max-w-md" }).children(
            releases.map((release) =>
              AccordionItem(h, {
                key: release.id,
                props: { value: release.id },
                view: (item) =>
                  AccordionItemRoot(h, item).children(
                    AccordionHeader(h, item).children(
                      AccordionTrigger(h, item).children(release.title)
                    ),
                    AccordionPanel(h, item)?.children(
                      AccordionContent(h).children(release.body)
                    )
                  )
              })
            )
          )
      })
    )
})
