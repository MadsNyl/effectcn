import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Toggle } from "#ui/toggle"

const ToggleDisabledMessage = UiSchema.TaggedEnum({
  ToggledPin: { pressed: Schema.Boolean },
  ToggledLock: { pressed: Schema.Boolean }
})

export const ToggleDisabled = Html.component({
  name: "ToggleDisabled",
  model: Schema.Struct({ pinned: Schema.Boolean, locked: Schema.Boolean }),
  message: ToggleDisabledMessage
}).make({
  init: () => ({ pinned: true, locked: true }),
  update: {
    ToggledPin: ($, { pressed }) => $.evolve({ pinned: pressed }),
    ToggledLock: ($, { pressed }) => $.evolve({ locked: pressed })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-4").children(
      h.div.class("flex flex-wrap items-center gap-2.5").children(
        Toggle(h, {
          variant: "outline",
          props: { pressed: model.locked },
          onToggle: ({ pressed }) => ToggleDisabledMessage.ToggledLock({ pressed })
        })
          .children("Lock"),
        // A disabled toggle keeps its pressed look and leaves the tab order.
        Toggle(h, {
          variant: "outline",
          props: { pressed: model.pinned, disabled: model.locked },
          onToggle: ({ pressed }) => ToggleDisabledMessage.ToggledPin({ pressed })
        })
          .children("Pinned"),
        Toggle(h, { variant: "outline", props: { pressed: false, disabled: true } })
          .children("Unavailable")
      ),
      h.p.class("text-xs text-muted-foreground").children(
        model.locked ? "Release Lock to change Pinned" : `Pinned is ${model.pinned ? "on" : "off"}`
      )
    )
})
