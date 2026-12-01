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

const Profile = Schema.Struct({ name: Schema.String, username: Schema.String })

const DialogFormMessage = UiSchema.TaggedEnum({
  RequestedOpenDialog: {},
  RequestedCloseDialog: {},
  UpdatedName: { value: Schema.String },
  UpdatedUsername: { value: Schema.String },
  SubmittedProfile: {}
})

const labelClass = "flex flex-col gap-1.5 text-[13px] font-medium"
const inputClass =
  "h-8.5 w-full rounded-md border border-input bg-background px-2.5 text-[13px] font-normal shadow-sm outline-none " +
  "transition-[border-color,box-shadow] duration-150 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/20"

export const DialogForm = Html.component({
  name: "DialogForm",
  model: Schema.Struct({ open: Schema.Boolean, saved: Profile, draft: Profile }),
  message: DialogFormMessage
}).make({
  init: () => {
    const profile = { name: "Ada Lovelace", username: "ada" }
    return { open: false, saved: profile, draft: profile }
  },
  update: {
    RequestedOpenDialog: ($) => $.evolve({ open: true, draft: $.model.saved }),
    RequestedCloseDialog: ($) => $.evolve({ open: false }),
    UpdatedName: ($, { value }) => $.evolve({ draft: { ...$.model.draft, name: value } }),
    UpdatedUsername: ($, { value }) => $.evolve({ draft: { ...$.model.draft, username: value } }),
    SubmittedProfile: ($) => $.evolve({ open: false, saved: $.model.draft })
  },
  view: (h, model) =>
    Dialog(h, {
      props: { open: model.open },
      onEmit: {
        RequestedOpen: () => DialogFormMessage.RequestedOpenDialog(),
        RequestedClose: () => DialogFormMessage.RequestedCloseDialog(),
        Settled: () => undefined
      },
      view: (dialog) =>
        h.div.class("flex flex-col items-center gap-3.5").children(
          dialog.trigger(h.button.class(buttonVariants({ variant: "outline" }))).children("Edit profile"),
          h.p.class("m-0 text-xs text-muted-foreground tabular-nums").children(`${model.saved.name} · @${model.saved.username}`),
          dialog.portal(h.div)?.children(
            DialogBackdrop(h, dialog),
            DialogViewport(h, dialog).children(
              DialogPopup(h, dialog).children(
                h.form.class("flex flex-col gap-4").on("submit", DialogFormMessage.SubmittedProfile()).children(
                  DialogHeader(h).children(
                    DialogTitle(h, dialog).children("Edit profile"),
                    DialogDescription(h, dialog).children(
                      "Change how your name shows to the rest of the team."
                    )
                  ),
                  h.label.class(labelClass).children(
                    "Name",
                    // Focus starts on the first field anyway; this picks the one to start on.
                    dialog.initialFocus(h.input.class(inputClass).attr("name", "name"))
                      .value(model.draft.name)
                      .on("input", ({ value }) => DialogFormMessage.UpdatedName({ value }))
                  ),
                  h.label.class(labelClass).children(
                    "Username",
                    h.input.class(inputClass).attr("name", "username")
                      .value(model.draft.username)
                      .on("input", ({ value }) => DialogFormMessage.UpdatedUsername({ value }))
                  ),
                  DialogFooter(h).children(
                    dialog.close(h.button.class(buttonVariants({ variant: "outline" }))).children("Cancel"),
                    h.button.class(buttonVariants()).attr("type", "submit").children("Save changes")
                  )
                )
              )
            )
          )
        )
    })
})
