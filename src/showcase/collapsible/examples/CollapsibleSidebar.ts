import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Collapsible } from "@effect/ui-kit"
import { Schema } from "effect"
import { CollapsiblePanel, CollapsibleRoot, CollapsibleTrigger } from "#ui/collapsible"

const CollapsibleSidebarMessage = UiSchema.TaggedEnum({
  ToggledSection: { id: Schema.String, open: Schema.Boolean }
})

const sections = [
  { id: "start", title: "Getting started", links: ["Introduction", "Installation", "Theming"] },
  { id: "components", title: "Components", links: ["Accordion", "Collapsible", "Dialog", "Tabs"] },
  { id: "guides", title: "Guides", links: ["Forms", "Server rendering"] }
]

export const CollapsibleSidebar = Html.component({
  name: "CollapsibleSidebar",
  model: Schema.Struct({ open: Schema.Array(Schema.String) }),
  message: CollapsibleSidebarMessage
}).make({
  init: () => ({ open: ["start"] }),
  update: {
    ToggledSection: ($, { id, open }) =>
      $.evolve({
        open: (ids) => open ? [...ids, id] : ids.filter((other) => other !== id)
      })
  },
  view: (h, model) =>
    h.nav.class("grid w-56 gap-0.5 rounded-lg border bg-card p-2").attr("aria-label", "Documentation").children(
      sections.map((section) =>
        Collapsible(h, {
          key: section.id,
          props: { open: model.open.includes(section.id) },
          onEmit: {
            Toggled: ({ open }) => CollapsibleSidebarMessage.ToggledSection({ id: section.id, open }),
            Settled: () => undefined
          },
          view: (collapsible) =>
            CollapsibleRoot(h, collapsible).children(
              CollapsibleTrigger(h, collapsible).children(section.title),
              CollapsiblePanel(h, collapsible)?.children(
                h.div.class("grid gap-px pt-0.5 pb-1.5 pl-3").children(
                  section.links.map((link) =>
                    h.a
                      .class(
                        "rounded-sm px-2.5 py-1.5 text-[13px] text-muted-foreground no-underline " +
                          "hover:bg-accent hover:text-foreground"
                      )
                      .attr("href", "#")
                      .children(link)
                  )
                )
              )
            )
        })
      )
    )
})
