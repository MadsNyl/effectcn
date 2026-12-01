import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Collapsible } from "@effect/ui-kit"
import { Schema } from "effect"
import { CollapsiblePanel, CollapsibleRoot, CollapsibleTrigger } from "#ui/collapsible"

const CollapsibleBasicMessage = UiSchema.TaggedEnum({
  ToggledCollapsible: { open: Schema.Boolean }
})

const row = "rounded-sm border px-3 py-2 font-mono text-[13px]"

export const CollapsibleBasic = Html.component({
  name: "CollapsibleBasic",
  model: Schema.Struct({ open: Schema.Boolean }),
  message: CollapsibleBasicMessage
}).make({
  init: () => ({ open: false }),
  update: {
    ToggledCollapsible: ($, { open }) => $.evolve({ open })
  },
  view: (h, model) =>
    Collapsible(h, {
      props: { open: model.open },
      onEmit: {
        Toggled: ({ open }) => CollapsibleBasicMessage.ToggledCollapsible({ open }),
        Settled: () => undefined
      },
      view: (collapsible) =>
        CollapsibleRoot(h, collapsible, { class: "max-w-xs" }).children(
          h.div.class("mb-2 flex items-center justify-between gap-3 text-sm font-medium").children(
            h.span.children("@effect-ts starred 3 repositories"),
            CollapsibleTrigger(h, collapsible, { variant: "icon" }).attr("aria-label", "Toggle repositories").children(
              h.el("svg").attrs({
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2",
                "stroke-linecap": "round",
                "stroke-linejoin": "round",
                "aria-hidden": "true"
              }).children(h.el("path").attr("d", "M7 15l5 5 5-5M7 9l5-5 5 5"))
            )
          ),
          h.div.class(row).children("effect-ts/effect"),
          CollapsiblePanel(h, collapsible)?.children(
            h.div.class("grid gap-2 pt-2").children(
              h.div.class(row).children("effect-ts/ui"),
              h.div.class(row).children("effect-ts/website")
            )
          )
        )
    })
})
