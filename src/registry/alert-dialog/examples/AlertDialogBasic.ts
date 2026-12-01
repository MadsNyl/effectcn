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

const AlertDialogBasicMessage = UiSchema.TaggedEnum({
  RequestedOpenAlertDialog: {},
  RequestedCloseAlertDialog: {},
  ClickedDelete: {},
  ClickedRestore: {}
})

export const AlertDialogBasic = Html.component({
  name: "AlertDialogBasic",
  model: Schema.Struct({ open: Schema.Boolean, deleted: Schema.Boolean }),
  message: AlertDialogBasicMessage
}).make({
  init: () => ({ open: false, deleted: false }),
  update: {
    RequestedOpenAlertDialog: ($) => $.evolve({ open: true }),
    RequestedCloseAlertDialog: ($) => $.evolve({ open: false }),
    ClickedDelete: ($) => $.evolve({ open: false, deleted: true }),
    ClickedRestore: ($) => $.evolve({ deleted: false })
  },
  view: (h, model) =>
    model.deleted
      ? h.div.class("flex flex-col items-center gap-3.5").children(
        h.p.class("m-0 text-xs text-muted-foreground tabular-nums").children("The project was deleted."),
        h.button.class(buttonVariants({ variant: "outline" }))
          .on("click", AlertDialogBasicMessage.ClickedRestore())
          .children("Undo")
      )
      : AlertDialog(h, {
        props: { open: model.open },
        onEmit: {
          RequestedOpen: () => AlertDialogBasicMessage.RequestedOpenAlertDialog(),
          RequestedClose: () => AlertDialogBasicMessage.RequestedCloseAlertDialog(),
          Settled: () => undefined
        },
        view: (alertDialog) =>
          h.div(
            alertDialog.trigger(h.button.class(buttonVariants({ variant: "destructive" }))).children(
              "Delete project"
            ),
            alertDialog.portal(h.div)?.children(
              AlertDialogBackdrop(h, alertDialog),
              AlertDialogViewport(h, alertDialog).children(
                AlertDialogPopup(h, alertDialog).children(
                  AlertDialogHeader(h).children(
                    AlertDialogTitle(h, alertDialog).children("Delete this project?"),
                    AlertDialogDescription(h, alertDialog).children(
                      "The project, its deployments and its logs are removed for everyone. You can't undo this."
                    )
                  ),
                  AlertDialogFooter(h).children(
                    // Focus starts on the safe choice, and a press outside doesn't close an alert dialog.
                    alertDialog.initialFocus(
                      alertDialog.close(h.button.class(buttonVariants({ variant: "outline" })))
                    ).children("Cancel"),
                    h.button.class(buttonVariants({ variant: "destructive" }))
                      .on("click", AlertDialogBasicMessage.ClickedDelete())
                      .children("Delete project")
                  )
                )
              )
            )
          )
      })
})
