import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { ToastProvider } from "@effect/ui-kit"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { Toaster } from "#ui/toast"

const ToastInPlaceTriggerMessage = UiSchema.TaggedEnum({ PressedInvite: {} })

const people = ["Ada", "Grace", "Linus", "Margaret"]

const ToastInPlaceTrigger = Html.component({
  name: "ToastInPlaceTrigger",
  model: Schema.Struct({ invited: Schema.Number }),
  message: ToastInPlaceTriggerMessage
}).make({
  init: () => ({ invited: 0 }),
  update: {
    PressedInvite: ($) =>
      $.evolve({ invited: (invited) => invited + 1 }).send(ToastProvider, {
        _tag: "RequestedAdd",
        toast: {
          id: `invite-${$.model.invited}`,
          type: "success",
          title: `Invitation sent to ${people[$.model.invited % people.length]}`
        }
      })
  },
  view: (h) => Button(h, { size: "sm", onPress: ToastInPlaceTriggerMessage.PressedInvite() }).children("Invite someone")
})

export const ToastInPlace = Html.component({
  name: "ToastInPlace",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    // With topLayer: false the viewport is no popover, so the card's
    // `relative` and `overflow-hidden` apply to it.
    ToastProvider(h, {
      props: { topLayer: false, timeout: 4000 },
      view: (toastProvider) =>
        h.section
          .class("relative flex h-60 w-full max-w-md flex-col items-start gap-1.5 overflow-hidden rounded-lg border bg-card p-4")
          .children(
            h.h3.class("text-sm font-semibold").children("Team"),
            h.p.class("mb-2 text-[13px] text-muted-foreground").children("Toasts stay inside this card."),
            ToastInPlaceTrigger(h, {}),
            Toaster(h, toastProvider, { class: "absolute inset-[auto_0.75rem_0.75rem_auto] w-[min(300px,calc(100%-1.5rem))]" })
          )
    })
})
