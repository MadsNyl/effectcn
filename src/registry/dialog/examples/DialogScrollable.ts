import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Dialog } from "@effect/ui-kit"
import { Schema } from "effect"
import { buttonVariants } from "#ui/button"
import {
  DialogBackdrop,
  DialogBody,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPopup,
  DialogTitle,
  DialogViewport
} from "#ui/dialog"

const DialogScrollableMessage = UiSchema.TaggedEnum({
  RequestedOpenDialog: {},
  RequestedCloseDialog: {},
  ClickedAccept: {}
})

const sections = [
  ["Using the service", "You may use the service only as these terms allow. You are responsible for what your account does and for keeping its password safe."],
  ["Your content", "What you upload stays yours. You give us the rights we need to store it, back it up and show it to the people you share it with."],
  ["Plans and billing", "Paid plans renew at the end of each period until you cancel. A cancelled plan stays active until the period it was paid for ends."],
  ["Acceptable use", "Don't use the service to break the law, to send spam, or to get at data or systems that aren't yours."],
  ["Availability", "We work to keep the service running, and we announce planned maintenance ahead of time on the status page."],
  ["Ending your account", "You can close your account at any time. We delete your content within thirty days of the account closing."],
  ["Changes to these terms", "When the terms change in a way that matters, we tell you by email at least two weeks before the change takes effect."]
] as const

export const DialogScrollable = Html.component({
  name: "DialogScrollable",
  model: Schema.Struct({ open: Schema.Boolean, accepted: Schema.Boolean }),
  message: DialogScrollableMessage
}).make({
  init: () => ({ open: false, accepted: false }),
  update: {
    RequestedOpenDialog: ($) => $.evolve({ open: true }),
    RequestedCloseDialog: ($) => $.evolve({ open: false }),
    ClickedAccept: ($) => $.evolve({ open: false, accepted: true })
  },
  view: (h, model) =>
    Dialog(h, {
      props: { open: model.open },
      onEmit: {
        RequestedOpen: () => DialogScrollableMessage.RequestedOpenDialog(),
        RequestedClose: () => DialogScrollableMessage.RequestedCloseDialog(),
        Settled: () => undefined
      },
      view: (dialog) =>
        h.div.class("flex flex-col items-center gap-3.5").children(
          dialog.trigger(h.button.class(buttonVariants({ variant: "outline" }))).children("Read the terms"),
          h.p.class("m-0 text-xs text-muted-foreground tabular-nums").children(model.accepted ? "Terms accepted" : "Terms not accepted yet"),
          dialog.portal(h.div)?.children(
            DialogBackdrop(h, dialog),
            DialogViewport(h, dialog).children(
              DialogPopup(h, dialog).children(
                DialogHeader(h).children(
                  DialogTitle(h, dialog).children("Terms of service"),
                  DialogDescription(h, dialog).children("Last updated 1 March 2026.")
                ),
                DialogBody(h, { scrollable: true }).attr("tabindex", "0").children(
                  ...sections.map(([heading, text]) => h.p.class("m-0 leading-relaxed").children(h.strong.class("text-foreground").children(heading), h.br, text))
                ),
                DialogFooter(h).children(
                  dialog.close(h.button.class(buttonVariants({ variant: "outline" }))).children("Decline"),
                  h.button.class(buttonVariants()).on("click", DialogScrollableMessage.ClickedAccept()).children("Accept")
                )
              )
            )
          )
        )
    })
})
