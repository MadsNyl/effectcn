import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { ToastProvider } from "@effect/ui-kit"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { Toaster } from "#ui/toast"

const ToastStackedTriggersMessage = UiSchema.TaggedEnum({ PressedAdd: {}, PressedClear: {} })

const subjects = ["Design review", "Lunch with Ada", "Release notes", "Standup", "Invoice #204"]

const ToastStackedTriggers = Html.component({
  name: "ToastStackedTriggers",
  model: Schema.Struct({ added: Schema.Number }),
  message: ToastStackedTriggersMessage
}).make({
  init: () => ({ added: 0 }),
  update: {
    PressedAdd: ($) =>
      $.evolve({ added: (added) => added + 1 }).send(ToastProvider, {
        _tag: "RequestedAdd",
        toast: {
          id: `reminder-${$.model.added}`,
          title: subjects[$.model.added % subjects.length]!,
          description: `Reminder ${$.model.added + 1}`
        }
      }),
    // One send per toast. Closing one that has already gone does nothing.
    PressedClear: ($) =>
      Array.from({ length: $.model.added }, (_, index) => `reminder-${index}`).reduce(
        (step, id) => step.send(ToastProvider, { _tag: "RequestedClose", id }),
        $.send(ToastProvider, { _tag: "RequestedClose", id: "reminder-0" }).evolve({ added: 0 })
      )
  },
  view: (h) =>
    h.div.class("flex flex-wrap items-center justify-center gap-2.5").children(
      Button(h, { onPress: ToastStackedTriggersMessage.PressedAdd() }).children("Add reminder"),
      Button(h, { variant: "outline", onPress: ToastStackedTriggersMessage.PressedClear() }).children("Clear all")
    )
})

export const ToastStacked = Html.component({
  name: "ToastStacked",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    ToastProvider(h, {
      props: { limit: 4, timeout: 0 },
      view: (toastProvider) =>
        h.div.class("flex flex-col items-center gap-4").children(
          ToastStackedTriggers(h, {}),
          h.p.class("text-xs text-muted-foreground tabular-nums").children(
            `${toastProvider.toasts.filter((toast) => toast.transitionStatus !== "ending").length} open, ${
              toastProvider.toasts.filter((toast) => toast.limited).length
            } past the limit of 4. ${toastProvider.expanded ? "Expanded." : "Hover the stack to expand it."}`
          ),
          Toaster(h, toastProvider)
        )
    })
})
