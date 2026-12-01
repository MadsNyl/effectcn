import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Collapsible } from "@effect/ui-kit"
import { Schema } from "effect"
import { CollapsiblePanel, CollapsibleRoot, CollapsibleTrigger } from "#ui/collapsible"

const CollapsibleShowMoreMessage = UiSchema.TaggedEnum({
  ToggledCollapsible: { open: Schema.Boolean }
})

const first = ["Accordion", "Avatar", "Button"]
const rest = ["Checkbox", "Collapsible", "Dialog", "Meter"]

export const CollapsibleShowMore = Html.component({
  name: "CollapsibleShowMore",
  model: Schema.Struct({ open: Schema.Boolean }),
  message: CollapsibleShowMoreMessage
}).make({
  init: () => ({ open: false }),
  update: {
    ToggledCollapsible: ($, { open }) => $.evolve({ open })
  },
  view: (h, model) =>
    Collapsible(h, {
      props: { open: model.open },
      onEmit: {
        Toggled: ({ open }) => CollapsibleShowMoreMessage.ToggledCollapsible({ open }),
        Settled: () => undefined
      },
      view: (collapsible) =>
        CollapsibleRoot(h, collapsible, { class: "max-w-xs" }).children(
          h.ul.class("m-0 grid list-none gap-2 p-0").children(
            first.map((name) => h.li.class("rounded-sm border px-3 py-2 text-[13px]").children(name))
          ),
          CollapsiblePanel(h, collapsible)?.children(
            h.ul.class("m-0 grid list-none gap-2 p-0 pt-2").children(
              rest.map((name) => h.li.class("rounded-sm border px-3 py-2 text-[13px]").children(name))
            )
          ),
          CollapsibleTrigger(h, collapsible, { variant: "link", class: "mt-3" }).children(
            collapsible.open ? "Show less" : `Show ${rest.length} more`
          )
        )
    })
})
