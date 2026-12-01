import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Switch } from "#ui/switch"

const SwitchCardMessage = UiSchema.TaggedEnum({ ToggledSharing: { checked: Schema.Boolean } })

export const SwitchCard = Html.component({
  name: "SwitchCard",
  model: Schema.Struct({ sharing: Schema.Boolean }),
  message: SwitchCardMessage
}).make({
  init: () => ({ sharing: true }),
  update: {
    ToggledSharing: ($, { checked }) => $.evolve({ sharing: checked })
  },
  view: (h, model) =>
    h.label
      .class(
        "flex w-full max-w-sm cursor-pointer items-center justify-between gap-6 rounded-lg border bg-card px-4 py-3.5 transition-colors duration-150 select-none has-[[data-checked]]:border-brand has-[[data-checked]]:bg-brand-wash"
      )
      .children(
        h.span.class("grid gap-0.5").children(
          h.span.class("text-[13px] font-medium").children("Share across devices"),
          h.span.class("text-[13px] text-muted-foreground").children(
            model.sharing ? "Focus is shared with your other devices." : "Focus stays on this device only."
          )
        ),
        Switch(h, {
          props: { checked: model.sharing },
          onToggle: ({ checked }) => SwitchCardMessage.ToggledSharing({ checked })
        })
      )
})
