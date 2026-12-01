import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Switch, SwitchLabel } from "#ui/switch"

const SwitchBasicMessage = UiSchema.TaggedEnum({ ToggledAirplaneMode: { checked: Schema.Boolean } })

export const SwitchBasic = Html.component({
  name: "SwitchBasic",
  model: Schema.Struct({ airplaneMode: Schema.Boolean }),
  message: SwitchBasicMessage
}).make({
  init: () => ({ airplaneMode: false }),
  update: {
    ToggledAirplaneMode: ($, { checked }) => $.evolve({ airplaneMode: checked })
  },
  view: (h, model) =>
    SwitchLabel(h).children(
      Switch(h, {
        props: { checked: model.airplaneMode },
        onToggle: ({ checked }) => SwitchBasicMessage.ToggledAirplaneMode({ checked })
      }),
      "Airplane mode"
    )
})
