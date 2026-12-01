import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Button } from "#ui/button"

export const CounterMessage = UiSchema.TaggedEnum({
  PressedDecrement: {},
  PressedIncrement: {}
})

export const Counter = Html.component({
  name: "Counter",
  model: Schema.Struct({ count: Schema.Number }),
  message: CounterMessage
}).make({
  init: () => ({ count: 0 }),
  update: {
    PressedDecrement: ($) => $.evolve({ count: (count) => count - 1 }),
    PressedIncrement: ($) => $.evolve({ count: (count) => count + 1 })
  },
  view: (h, model) =>
    h.div.class("flex items-center gap-3").children(
      Button(h, { variant: "outline", size: "icon", onPress: CounterMessage.PressedDecrement() }).children("−"),
      h.output.class("w-8 text-center tabular-nums").children(String(model.count)),
      Button(h, { size: "icon", onPress: CounterMessage.PressedIncrement() }).children("+")
    )
})
