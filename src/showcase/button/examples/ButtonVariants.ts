import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Button } from "#ui/button"

const ButtonVariantsMessage = UiSchema.TaggedEnum({ PressedButton: {} })

const variants = ["default", "secondary", "outline", "ghost", "brand", "destructive", "link"] as const

export const ButtonVariants = Html.component({
  name: "ButtonVariants",
  model: Schema.Struct({ presses: Schema.Number }),
  message: ButtonVariantsMessage
}).make({
  init: () => ({ presses: 0 }),
  update: {
    PressedButton: ($) => $.evolve({ presses: (presses) => presses + 1 })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-4").children(
      h.div.class("flex flex-wrap items-center justify-center gap-2.5").children(
        ...variants.map((variant) =>
          Button(h, { variant, onPress: ButtonVariantsMessage.PressedButton() })
            .children(variant[0]!.toUpperCase() + variant.slice(1))
        )
      ),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(`Pressed ${model.presses} times`)
    )
})
