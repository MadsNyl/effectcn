import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { ToastProvider } from "@effect/ui-kit"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { Toast, ToastAction as ToastActionButton, ToastContent, ToastText, ToastTitle, ToastViewport } from "#ui/toast"

const ToastActionFilesMessage = UiSchema.TaggedEnum({ PressedDelete: { file: Schema.String } })

const ToastActionFilesEvents = UiSchema.TaggedEnum({ Deleted: { file: Schema.String } })

const ToastActionFiles = Html.component({
  name: "ToastActionFiles",
  props: Schema.Struct({ files: Schema.Array(Schema.String) }),
  model: Schema.Struct({}),
  message: ToastActionFilesMessage,
  events: ToastActionFilesEvents
}).make({
  init: () => ({}),
  update: {
    PressedDelete: ($, { file }) =>
      $.send(ToastProvider, {
        _tag: "RequestedAdd",
        toast: { id: file, title: `Moved ${file} to the bin`, timeout: 8000 }
      }).emit(ToastActionFilesEvents.Deleted({ file }))
  },
  view: (h) =>
    h.props.files.length === 0
      ? h.p.class("text-xs text-muted-foreground").children("Nothing left to delete.")
      : h.ul.class("grid w-72 gap-1.5").children(
        h.props.files.map((file) =>
          h.li.key(file).class("flex items-center justify-between gap-3 rounded-md border py-1 pr-1 pl-3 text-[13px]")
            .children(
              file,
              Button(h, { variant: "ghost", size: "sm", onPress: ToastActionFilesMessage.PressedDelete({ file }) })
                .children("Delete")
            )
        )
      )
})

const ToastActionMessage = UiSchema.TaggedEnum({
  DeletedFile: { file: Schema.String },
  ClickedUndo: { file: Schema.String }
})

const files = ["invoice.pdf", "notes.md", "photo.png"]

export const ToastAction = Html.component({
  name: "ToastAction",
  model: Schema.Struct({ deleted: Schema.Array(Schema.String) }),
  message: ToastActionMessage
}).make({
  init: () => ({ deleted: [] }),
  update: {
    DeletedFile: ($, { file }) => $.evolve({ deleted: (deleted) => [...deleted, file] }),
    ClickedUndo: ($, { file }) => $.evolve({ deleted: (deleted) => deleted.filter((other) => other !== file) })
  },
  view: (h, model) =>
    ToastProvider(h, {
      view: (toastProvider) =>
        h.div(
          ToastActionFiles(h, {
            props: { files: files.filter((file) => !model.deleted.includes(file)) },
            onEmit: { Deleted: ({ file }) => ToastActionMessage.DeletedFile({ file }) }
          }),
          ToastViewport(h, toastProvider).children(
            toastProvider.toasts.map((toast) =>
              Toast(h, toastProvider, toast).children(
                ToastContent(h, toastProvider, toast, { class: "items-center" }).children(
                  ToastText(h).children(ToastTitle(h, toastProvider, toast)),
                  // Stacking `close` on the action closes the toast, and the
                  // consumer's own handler runs after the provider's.
                  toastProvider
                    .close({ element: ToastActionButton(h, toastProvider, toast), toast })
                    .on("click", ToastActionMessage.ClickedUndo({ file: toast.id }))
                    .children("Undo")
                )
              )
            )
          )
        )
    })
})
