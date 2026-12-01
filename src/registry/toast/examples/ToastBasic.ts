import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { ToastProvider } from "@effect/ui-kit"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { Toaster } from "#ui/toast"

const ToastBasicTriggerMessage = UiSchema.TaggedEnum({ PressedAddToCalendar: {} })

// A sender sits below the provider and posts to it from `update`.
const ToastBasicTrigger = Html.component({
  name: "ToastBasicTrigger",
  model: Schema.Struct({ scheduled: Schema.Number }),
  message: ToastBasicTriggerMessage
}).make({
  init: () => ({ scheduled: 0 }),
  update: {
    PressedAddToCalendar: ($) =>
      $.evolve({ scheduled: (scheduled) => scheduled + 1 }).send(ToastProvider, {
        _tag: "RequestedAdd",
        toast: {
          id: `event-${$.model.scheduled}`,
          title: "Event has been created",
          description: "Sunday, December 3 at 9:00 AM"
        }
      })
  },
  view: (h) =>
    Button(h, { variant: "outline", onPress: ToastBasicTriggerMessage.PressedAddToCalendar() }).children(
      "Add to calendar"
    )
})

export const ToastBasic = Html.component({
  name: "ToastBasic",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    ToastProvider(h, {
      view: (toastProvider) => h.div(ToastBasicTrigger(h, {}), Toaster(h, toastProvider))
    })
})
