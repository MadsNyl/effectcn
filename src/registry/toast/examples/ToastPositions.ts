import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { ToastProvider } from "@effect/ui-kit"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { Toaster } from "#ui/toast"

const Position = Schema.Literals([
  "top-left",
  "top-center",
  "top-right",
  "bottom-left",
  "bottom-center",
  "bottom-right"
])

const ToastPositionsTriggerMessage = UiSchema.TaggedEnum({ PressedShow: {} })

const ToastPositionsTrigger = Html.component({
  name: "ToastPositionsTrigger",
  props: Schema.Struct({ position: Position }),
  model: Schema.Struct({ shown: Schema.Number }),
  message: ToastPositionsTriggerMessage
}).make({
  init: () => ({ shown: 0 }),
  update: {
    PressedShow: ($) =>
      $.evolve({ shown: (shown) => shown + 1 }).send(ToastProvider, {
        _tag: "RequestedAdd",
        toast: {
          id: `copied-${$.model.shown}`,
          title: "Copied to clipboard",
          description: `Shown at ${$.props.position}.`
        }
      })
  },
  view: (h) => Button(h, { onPress: ToastPositionsTriggerMessage.PressedShow() }).children("Show toast")
})

const ToastPositionsMessage = UiSchema.TaggedEnum({ PressedPosition: { position: Position } })

export const ToastPositions = Html.component({
  name: "ToastPositions",
  model: Schema.Struct({ position: Position }),
  message: ToastPositionsMessage
}).make({
  init: () => ({ position: "top-center" }),
  update: {
    PressedPosition: ($, { position }) => $.evolve({ position })
  },
  view: (h, model) =>
    ToastProvider(h, {
      view: (toastProvider) =>
        h.div.class("flex flex-col items-center gap-4").children(
          h.div.class("grid grid-cols-3 gap-1").attrs({ role: "group", "aria-label": "Position" }).children(
            Position.literals.map((position) =>
              Button(h, {
                variant: position === model.position ? "secondary" : "ghost",
                size: "sm",
                onPress: ToastPositionsMessage.PressedPosition({ position })
              })
                .attr("aria-pressed", position === model.position ? "true" : "false")
                .children(position)
            )
          ),
          ToastPositionsTrigger(h, { props: { position: model.position } }),
          Toaster(h, toastProvider, { position: model.position })
        )
    })
})
