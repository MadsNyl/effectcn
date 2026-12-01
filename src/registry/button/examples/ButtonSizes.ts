import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Button } from "#ui/button"

const ButtonSizesMessage = UiSchema.TaggedEnum({ PressedButton: { size: Schema.String } })

const sizes = [
  { size: "sm", label: "Small" },
  { size: "default", label: "Default" },
  { size: "lg", label: "Large" }
] as const

export const ButtonSizes = Html.component({
  name: "ButtonSizes",
  model: Schema.Struct({ last: Schema.NullOr(Schema.String) }),
  message: ButtonSizesMessage
}).make({
  init: () => ({ last: null }),
  update: {
    PressedButton: ($, { size }) => $.evolve({ last: size })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-4").children(
      h.div.class("flex flex-wrap items-center justify-center gap-2.5").children(
        ...sizes.map(({ label, size }) =>
          Button(h, { size, onPress: ButtonSizesMessage.PressedButton({ size }) }).children(label)
        )
      ),
      h.div.class("flex flex-wrap items-center justify-center gap-2.5").children(
        ...sizes.map(({ label, size }) =>
          Button(h, { variant: "outline", size, onPress: ButtonSizesMessage.PressedButton({ size }) })
            .children(label)
        )
      ),
      h.p.class("text-xs text-muted-foreground").children(
        model.last === null ? "Press a button" : `Pressed the ${model.last} size`
      )
    )
})
