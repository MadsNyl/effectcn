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

const AlertDialogRowsMessage = UiSchema.TaggedEnum({
  RequestedOpenAlertDialog: { triggerId: Schema.NullOr(Schema.String) },
  RequestedCloseAlertDialog: {},
  ClickedRevoke: {},
  ClickedReset: {}
})

const allKeys = [
  { id: "key-ci", name: "CI deploys", prefix: "sk_live_8f2a" },
  { id: "key-staging", name: "Staging", prefix: "sk_test_c41d" },
  { id: "key-laptop", name: "Ada's laptop", prefix: "sk_live_02be" }
] as const

export const AlertDialogRows = Html.component({
  name: "AlertDialogRows",
  model: Schema.Struct({
    open: Schema.Boolean,
    triggerId: Schema.NullOr(Schema.String),
    revoked: Schema.Array(Schema.String)
  }),
  message: AlertDialogRowsMessage
}).make({
  init: () => ({ open: false, triggerId: null, revoked: [] }),
  update: {
    RequestedOpenAlertDialog: ($, { triggerId }) => $.evolve({ open: true, triggerId }),
    RequestedCloseAlertDialog: ($) => $.evolve({ open: false }),
    ClickedRevoke: ($) =>
      $.evolve({
        open: false,
        revoked: (revoked) => $.model.triggerId === null ? revoked : [...revoked, $.model.triggerId]
      }),
    ClickedReset: ($) => $.evolve({ revoked: [] })
  },
  view: (h, model) => {
    const keys = allKeys.filter(({ id }) => !model.revoked.includes(id))
    const current = allKeys.find(({ id }) => id === model.triggerId)
    // One alert dialog for the whole list: each row's trigger reports its id.
    return AlertDialog(h, {
      props: { open: model.open, triggerId: model.triggerId },
      onEmit: {
        RequestedOpen: ({ triggerId }) => AlertDialogRowsMessage.RequestedOpenAlertDialog({ triggerId }),
        RequestedClose: () => AlertDialogRowsMessage.RequestedCloseAlertDialog(),
        Settled: () => undefined
      },
      view: (alertDialog) =>
        h.div.class("flex w-full max-w-sm flex-col gap-3.5").children(
          keys.length === 0
            ? h.div.class("flex flex-wrap items-center justify-center gap-2.5").children(
              h.span.class("m-0 text-xs text-muted-foreground tabular-nums").children("No API keys left."),
              h.button.class(buttonVariants({ variant: "outline", size: "sm" }))
                .on("click", AlertDialogRowsMessage.ClickedReset())
                .children("Start over")
            )
            : h.ul.class("m-0 flex list-none flex-col divide-y rounded-lg border p-0").children(
              ...keys.map(({ id, name, prefix }) =>
                h.li.key(id).class("flex items-center justify-between gap-4 py-2 pr-2 pl-3.5").children(
                  h.span.class("flex flex-col text-[13px]").children(
                    h.strong.class("font-medium").children(name),
                    h.code.class("font-mono text-xs text-muted-foreground").children(`${prefix}…`)
                  ),
                  alertDialog.trigger(
                    h.button.class(buttonVariants({ variant: "ghost", size: "sm" })).attr("id", id)
                  ).children("Revoke")
                )
              )
            ),
          alertDialog.portal(h.div)?.children(
            AlertDialogBackdrop(h, alertDialog),
            AlertDialogViewport(h, alertDialog).children(
              AlertDialogPopup(h, alertDialog).children(
                AlertDialogHeader(h).children(
                  AlertDialogTitle(h, alertDialog).children(
                    `Revoke “${current?.name ?? "this key"}”?`
                  ),
                  AlertDialogDescription(h, alertDialog).children(
                    "Requests signed with this key start failing right away."
                  )
                ),
                AlertDialogFooter(h).children(
                  alertDialog.initialFocus(
                    alertDialog.close(h.button.class(buttonVariants({ variant: "outline" })))
                  ).children("Cancel"),
                  h.button.class(buttonVariants({ variant: "destructive" }))
                    .on("click", AlertDialogRowsMessage.ClickedRevoke())
                    .children("Revoke key")
                )
              )
            )
          )
        )
    })
  }
})
