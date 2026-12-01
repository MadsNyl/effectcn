import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Dialog } from "@effect/ui-kit"
import { Schema } from "effect"
import { buttonVariants } from "#ui/button"
import {
  DialogBackdrop,
  DialogCloseIcon,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPopup,
  DialogTitle,
  DialogViewport
} from "#ui/dialog"

const DialogBasicMessage = UiSchema.TaggedEnum({
  RequestedOpenDialog: {},
  RequestedCloseDialog: {}
})

export const DialogBasic = Html.component({
  name: "DialogBasic",
  model: Schema.Struct({ open: Schema.Boolean }),
  message: DialogBasicMessage
}).make({
  init: () => ({ open: false }),
  update: {
    RequestedOpenDialog: ($) => $.evolve({ open: true }),
    RequestedCloseDialog: ($) => $.evolve({ open: false })
  },
  view: (h, model) =>
    Dialog(h, {
      props: { open: model.open },
      onEmit: {
        RequestedOpen: () => DialogBasicMessage.RequestedOpenDialog(),
        RequestedClose: () => DialogBasicMessage.RequestedCloseDialog(),
        Settled: () => undefined
      },
      view: (dialog) =>
        h.div(
          dialog.trigger(h.button.class(buttonVariants({ variant: "outline" }))).children("Share project"),
          dialog.portal(h.div)?.children(
            DialogBackdrop(h, dialog),
            DialogViewport(h, dialog).children(
              DialogPopup(h, dialog).children(
                DialogHeader(h).children(
                  DialogTitle(h, dialog).children("Share this project"),
                  DialogDescription(h, dialog).children(
                    "Anyone with the link can view the project. Only members can edit it."
                  )
                ),
                DialogFooter(h).children(
                  dialog.close(h.button.class(buttonVariants({ variant: "outline" }))).children("Cancel"),
                  dialog.close(h.button.class(buttonVariants())).children("Copy link")
                ),
                DialogCloseIcon(h, dialog)
              )
            )
          )
        )
    })
})
