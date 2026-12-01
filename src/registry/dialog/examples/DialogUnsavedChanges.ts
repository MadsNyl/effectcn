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

const DialogUnsavedChangesMessage = UiSchema.TaggedEnum({
  RequestedOpenDialog: {},
  RequestedCloseDialog: {},
  UpdatedNote: { value: Schema.String },
  ClickedKeepEditing: {},
  ClickedDiscard: {},
  ClickedSave: {}
})

const labelClass = "flex flex-col gap-1.5 text-[13px] font-medium"
const textareaClass =
  "min-h-24 w-full resize-y rounded-md border border-input bg-background px-2.5 py-2 text-[13px] font-normal shadow-sm " +
  "outline-none transition-[border-color,box-shadow] duration-150 focus-visible:border-ring focus-visible:ring-3 " +
  "focus-visible:ring-ring/20"

export const DialogUnsavedChanges = Html.component({
  name: "DialogUnsavedChanges",
  model: Schema.Struct({
    open: Schema.Boolean,
    saved: Schema.String,
    draft: Schema.String,
    asking: Schema.Boolean
  }),
  message: DialogUnsavedChangesMessage
}).make({
  init: () => ({ open: false, saved: "", draft: "", asking: false }),
  update: {
    RequestedOpenDialog: ($) => $.evolve({ open: true, draft: $.model.saved, asking: false }),
    // The dialog stays open until `open` changes, so a close can be refused.
    RequestedCloseDialog: ($) =>
      $.model.draft === $.model.saved ? $.evolve({ open: false }) : $.evolve({ asking: true }),
    UpdatedNote: ($, { value }) => $.evolve({ draft: value, asking: false }),
    ClickedKeepEditing: ($) => $.evolve({ asking: false }),
    ClickedDiscard: ($) => $.evolve({ open: false, asking: false }),
    ClickedSave: ($) => $.evolve({ open: false, asking: false, saved: $.model.draft })
  },
  view: (h, model) =>
    Dialog(h, {
      props: { open: model.open },
      onEmit: {
        RequestedOpen: () => DialogUnsavedChangesMessage.RequestedOpenDialog(),
        RequestedClose: () => DialogUnsavedChangesMessage.RequestedCloseDialog(),
        Settled: () => undefined
      },
      view: (dialog) =>
        h.div.class("flex flex-col items-center gap-3.5").children(
          dialog.trigger(h.button.class(buttonVariants({ variant: "outline" }))).children(
            model.saved === "" ? "Add a note" : "Edit note"
          ),
          h.p.class("m-0 text-xs text-muted-foreground tabular-nums").children(model.saved === "" ? "No note yet" : `Note: ${model.saved}`),
          dialog.portal(h.div)?.children(
            DialogBackdrop(h, dialog),
            DialogViewport(h, dialog).children(
              DialogPopup(h, dialog).children(
                DialogHeader(h).children(
                  DialogTitle(h, dialog).children("Note"),
                  DialogDescription(h, dialog).children(
                    "Type something, then press Escape or click outside."
                  )
                ),
                h.label.class(labelClass).children(
                  "Note",
                  h.textarea.class(textareaClass)
                    .value(model.draft)
                    .on("input", ({ value }) => DialogUnsavedChangesMessage.UpdatedNote({ value }))
                ),
                model.asking
                  ? h.div
                    .class(
                      "flex flex-wrap items-center justify-between gap-2.5 rounded-md border border-destructive/35 " +
                        "bg-destructive/8 px-3 py-2.5 text-[13px]"
                    )
                    .attr("role", "alert").children(
                    h.p.class("m-0 font-medium").children("Discard your changes?"),
                    h.div.class("flex gap-2").children(
                      h.button.class(buttonVariants({ variant: "outline", size: "sm" }))
                        .on("click", DialogUnsavedChangesMessage.ClickedKeepEditing())
                        .children("Keep editing"),
                      h.button.class(buttonVariants({ variant: "destructive", size: "sm" }))
                        .on("click", DialogUnsavedChangesMessage.ClickedDiscard())
                        .children("Discard")
                    )
                  )
                  : DialogFooter(h).children(
                    dialog.close(h.button.class(buttonVariants({ variant: "outline" }))).children("Cancel"),
                    h.button.class(buttonVariants()).on("click", DialogUnsavedChangesMessage.ClickedSave()).children("Save")
                  )
              )
            )
          )
        )
    })
})
