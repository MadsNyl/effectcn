import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Collapsible } from "@effect/ui-kit"
import { Schema } from "effect"
import { CollapsiblePanel, CollapsibleRoot, CollapsibleTrigger } from "#ui/collapsible"

const CollapsibleKeepMountedMessage = UiSchema.TaggedEnum({
  ToggledCollapsible: { open: Schema.Boolean }
})

export const CollapsibleKeepMounted = Html.component({
  name: "CollapsibleKeepMounted",
  model: Schema.Struct({ open: Schema.Boolean }),
  message: CollapsibleKeepMountedMessage
}).make({
  init: () => ({ open: true }),
  update: {
    ToggledCollapsible: ($, { open }) => $.evolve({ open })
  },
  view: (h, model) =>
    // The closed panel stays in the page with `hidden`, so the draft survives.
    Collapsible(h, {
      props: { open: model.open, keepMounted: true },
      onEmit: {
        Toggled: ({ open }) => CollapsibleKeepMountedMessage.ToggledCollapsible({ open }),
        Settled: () => undefined
      },
      view: (collapsible) =>
        CollapsibleRoot(h, collapsible, { class: "max-w-xs" }).children(
          CollapsibleTrigger(h, collapsible).children("Delivery note"),
          CollapsiblePanel(h, collapsible)?.children(
            h.div.class("p-1 pt-2").children(
              h.textarea
                .class(
                  "block min-h-20 w-full resize-y rounded-sm border border-input bg-background px-2.5 py-2 " +
                    "text-[13px] placeholder:text-muted-foreground"
                )
                .attrs({
                  "aria-label": "Delivery note",
                  placeholder: "Type a note, close the section and open it again."
                })
            )
          ),
          h.p.class("m-0 mt-2.5 px-2.5 text-xs text-muted-foreground").children(
            collapsible.open ? "The section is open." : "Closed, and the note is still in the page."
          )
        )
    })
})
