import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { AlertDialog } from "@effect/ui-kit"
import { Schema } from "effect"
import { buttonVariants } from "#ui/button"
import {
  AlertDialogBackdrop,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogPopup,
  AlertDialogTitle,
  AlertDialogViewport
} from "#ui/alert-dialog"

const AlertDialogDiscardMessage = UiSchema.TaggedEnum({
  UpdatedDraft: { value: Schema.String },
  RequestedOpenAlertDialog: {},
  RequestedCloseAlertDialog: {},
  ClickedDiscard: {}
})

const labelClass = "flex flex-col gap-1.5 text-[13px] font-medium"
const textareaClass =
  "min-h-24 w-full resize-y rounded-md border border-input bg-background px-2.5 py-2 text-[13px] font-normal shadow-sm " +
  "outline-none transition-[border-color,box-shadow] duration-150 focus-visible:border-ring focus-visible:ring-3 " +
  "focus-visible:ring-ring/20"

export const AlertDialogDiscard = Html.component({
  name: "AlertDialogDiscard",
  model: Schema.Struct({ draft: Schema.String, open: Schema.Boolean }),
  message: AlertDialogDiscardMessage
}).make({
  init: () => ({ draft: "Thanks for the review. I've pushed the fixes and", open: false }),
  update: {
    UpdatedDraft: ($, { value }) => $.evolve({ draft: value }),
    RequestedOpenAlertDialog: ($) => $.evolve({ open: true }),
    RequestedCloseAlertDialog: ($) => $.evolve({ open: false }),
    ClickedDiscard: ($) => $.evolve({ draft: "", open: false })
  },
  view: (h, model) =>
    AlertDialog(h, {
      props: { open: model.open },
      onEmit: {
        RequestedOpen: () => AlertDialogDiscardMessage.RequestedOpenAlertDialog(),
        RequestedClose: () => AlertDialogDiscardMessage.RequestedCloseAlertDialog(),
        Settled: () => undefined
      },
      view: (alertDialog) =>
        h.div.class("flex w-full max-w-sm flex-col gap-3.5").children(
          h.label.class(labelClass).children(
            "Reply",
            h.textarea.class(textareaClass)
              .attr("placeholder", "Write a reply")
              .value(model.draft)
              .on("input", ({ value }) => AlertDialogDiscardMessage.UpdatedDraft({ value }))
          ),
          h.div.class("flex flex-wrap items-center justify-center gap-2.5").children(
            alertDialog.trigger(
              h.button.class(buttonVariants({ variant: "ghost" })).disabled(model.draft === "")
            ).children("Discard"),
            h.button.class(buttonVariants()).disabled(model.draft === "").children("Send")
          ),
          alertDialog.portal(h.div)?.children(
            AlertDialogBackdrop(h, alertDialog),
            AlertDialogViewport(h, alertDialog).children(
              AlertDialogPopup(h, alertDialog, { size: "sm" }).children(
                AlertDialogHeader(h).children(
                  AlertDialogTitle(h, alertDialog).children("Discard this reply?"),
                  AlertDialogDescription(h, alertDialog).children(
                    "What you wrote isn't saved anywhere else."
                  )
                ),
                AlertDialogFooter(h).children(
                  alertDialog.initialFocus(
                    alertDialog.close(h.button.class(buttonVariants({ variant: "outline" })))
                  ).children("Keep writing"),
                  h.button.class(buttonVariants({ variant: "destructive" }))
                    .on("click", AlertDialogDiscardMessage.ClickedDiscard())
                    .children("Discard")
                )
              )
            )
          )
        )
    })
})
