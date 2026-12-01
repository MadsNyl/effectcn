import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { ToastProvider } from "@effect/ui-kit"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { Toaster } from "#ui/toast"

const ToastTypesTriggersMessage = UiSchema.TaggedEnum({
  PressedType: { type: Schema.String }
})

const toasts: Record<string, { readonly title: string; readonly description: string }> = {
  success: { title: "Changes saved", description: "Your profile is up to date." },
  info: { title: "New version available", description: "Reload the page to update." },
  warning: { title: "Storage almost full", description: "You have used 92% of your quota." },
  error: { title: "Couldn't send message", description: "Check your connection and try again." }
}

const ToastTypesTriggers = Html.component({
  name: "ToastTypesTriggers",
  model: Schema.Struct({}),
  message: ToastTypesTriggersMessage
}).make({
  init: () => ({}),
  update: {
    // `type` is any string, and shows as data-type on every part. An error is
    // worth interrupting for, so it is announced at once.
    PressedType: ($, { type }) =>
      $.send(ToastProvider, {
        _tag: "RequestedAdd",
        toast: { id: type, type, priority: type === "error" ? "high" : "low", ...toasts[type] }
      })
  },
  view: (h) =>
    h.div.class("flex flex-wrap items-center justify-center gap-2.5").children(
      Object.keys(toasts).map((type) =>
        Button(h, { variant: "outline", onPress: ToastTypesTriggersMessage.PressedType({ type }) }).children(
          type[0]!.toUpperCase() + type.slice(1)
        )
      )
    )
})

export const ToastTypes = Html.component({
  name: "ToastTypes",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    ToastProvider(h, {
      view: (toastProvider) => h.div(ToastTypesTriggers(h, {}), Toaster(h, toastProvider))
    })
})
