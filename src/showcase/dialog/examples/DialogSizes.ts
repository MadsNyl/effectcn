import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Dialog } from "@effect/ui-kit"
import { Schema } from "effect"
import { buttonVariants } from "#ui/button"
import {
  DialogBackdrop,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPopup,
  DialogTitle,
  DialogViewport
} from "#ui/dialog"

const DialogSizesMessage = UiSchema.TaggedEnum({
  RequestedOpenDialog: { triggerId: Schema.NullOr(Schema.String) },
  RequestedCloseDialog: {}
})

const sizes = [
  { id: "dialog-size-sm", size: "sm", label: "Small" },
  { id: "dialog-size-default", size: "default", label: "Default" },
  { id: "dialog-size-lg", size: "lg", label: "Large" },
  { id: "dialog-size-full", size: "full", label: "Full screen" }
] as const

export const DialogSizes = Html.component({
  name: "DialogSizes",
  model: Schema.Struct({ open: Schema.Boolean, triggerId: Schema.NullOr(Schema.String) }),
  message: DialogSizesMessage
}).make({
  init: () => ({ open: false, triggerId: null }),
  update: {
    RequestedOpenDialog: ($, { triggerId }) => $.evolve({ open: true, triggerId }),
    RequestedCloseDialog: ($) => $.evolve({ open: false })
  },
  view: (h, model) =>
    // One dialog with a trigger per size: each trigger reports its id as it opens the dialog.
    Dialog(h, {
      props: { open: model.open, triggerId: model.triggerId },
      onEmit: {
        RequestedOpen: ({ triggerId }) => DialogSizesMessage.RequestedOpenDialog({ triggerId }),
        RequestedClose: () => DialogSizesMessage.RequestedCloseDialog(),
        Settled: () => undefined
      },
      view: (dialog) => {
        const current = sizes.find(({ id }) => id === dialog.triggerId) ?? sizes[1]
        return h.div.class("flex flex-wrap items-center justify-center gap-2.5").children(
          ...sizes.map(({ id, label }) =>
            dialog.trigger(h.button.class(buttonVariants({ variant: "outline" })).attr("id", id)).children(label)
          ),
          dialog.portal(h.div)?.children(
            DialogBackdrop(h, dialog),
            DialogViewport(h, dialog, { size: current.size }).children(
              DialogPopup(h, dialog, { size: current.size }).children(
                DialogHeader(h).children(
                  DialogTitle(h, dialog).children(`${current.label} dialog`),
                  DialogDescription(h, dialog).children(
                    current.size === "full"
                      ? "The viewport drops its padding and the popup fills it."
                      : "The popup's width comes from the size option."
                  )
                ),
                DialogFooter(h).children(
                  dialog.close(h.button.class(buttonVariants())).children("Close")
                )
              )
            )
          )
        )
      }
    })
})
