import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Collapsible, CollapsibleToggleReason } from "@effect/ui-kit"
import { Schema } from "effect"
import { CollapsiblePanel, CollapsibleRoot, CollapsibleTrigger } from "#ui/collapsible"

const CollapsibleHiddenUntilFoundMessage = UiSchema.TaggedEnum({
  ToggledCollapsible: { open: Schema.Boolean, reason: CollapsibleToggleReason }
})

export const CollapsibleHiddenUntilFound = Html.component({
  name: "CollapsibleHiddenUntilFound",
  model: Schema.Struct({ open: Schema.Boolean, reason: Schema.NullOr(CollapsibleToggleReason) }),
  message: CollapsibleHiddenUntilFoundMessage
}).make({
  init: () => ({ open: false, reason: null }),
  update: {
    ToggledCollapsible: ($, { open, reason }) => $.evolve({ open, reason })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-xs flex-col gap-3").children(
      // The closed panel stays in the page as hidden="until-found".
      Collapsible(h, {
        props: { open: model.open, hiddenUntilFound: true },
        onEmit: {
          Toggled: ({ open, reason }) => CollapsibleHiddenUntilFoundMessage.ToggledCollapsible({ open, reason }),
          Settled: () => undefined
        },
        view: (collapsible) =>
          CollapsibleRoot(h, collapsible).children(
            CollapsibleTrigger(h, collapsible).children("Where is the lighthouse?"),
            CollapsiblePanel(h, collapsible)?.children(
              h.p.class("m-0 px-2.5 pt-1 pb-2.5 text-[13px] leading-relaxed text-muted-foreground").children(
                "The lighthouse stands on Skerryvore, twelve miles off the coast of Tiree."
              )
            )
          )
      }),
      h.p.class("m-0 px-2.5 text-xs text-muted-foreground").children(
        model.reason === null
          ? "Use your browser's find-in-page to search for \"Skerryvore\"."
          : `Last toggled by: ${model.reason}`
      )
    )
})
