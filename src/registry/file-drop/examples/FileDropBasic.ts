import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { FileDrop } from "@effect/ui-kit"
import { Schema } from "effect"
import { FileDropHint, FileDropIcon, FileDropTitle, FileDropTrigger, FileDropZone } from "#ui/file-drop"

const FileDropBasicMessage = UiSchema.TaggedEnum({
  PickedFile: { name: Schema.String, size: Schema.Number },
  RejectedFiles: { count: Schema.Number }
})

const UploadIcon = <M>(h: Html.H<M>) =>
  h.el("svg")
    .attrs({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "aria-hidden": "true" })
    .children(h.el("path").attr("d", "M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"))

const formatSize = (bytes: number) =>
  bytes < 1024
    ? `${bytes} B`
    : bytes < 1024 * 1024
    ? `${(bytes / 1024).toFixed(1)} KB`
    : `${(bytes / 1024 / 1024).toFixed(1)} MB`

export const FileDropBasic = Html.component({
  name: "FileDropBasic",
  model: Schema.Struct({
    file: Schema.NullOr(Schema.Struct({ name: Schema.String, size: Schema.Number })),
    error: Schema.NullOr(Schema.String)
  }),
  message: FileDropBasicMessage
}).make({
  init: () => ({ file: null, error: null }),
  update: {
    // A `File` isn't plain data: the Model keeps its name and size.
    PickedFile: (_, { name, size }) => ({ file: { name, size }, error: null }),
    RejectedFiles: ($, { count }) => $.evolve({ error: `Drop one file, not ${count}.` })
  },
  view: (h, model) =>
    FileDrop(h, {
      onEmit: {
        Picked: ({ files: [file] }) =>
          file === undefined ? undefined : FileDropBasicMessage.PickedFile({ name: file.name, size: file.size }),
        Rejected: ({ files }) => FileDropBasicMessage.RejectedFiles({ count: files.length })
      },
      view: (fileDrop) =>
        h.div.class("mx-auto flex w-full max-w-sm flex-col gap-3").children(
          FileDropZone(h, fileDrop).children(
            FileDropIcon(h).children(UploadIcon(h)),
            FileDropTitle(h).children("Drag a file here, or ", FileDropTrigger(h, fileDrop).children("browse")),
            FileDropHint(h).children("One file, any type")
          ),
          model.error !== null
            ? h.p.class("m-0 text-xs text-destructive").attr("role", "alert").children(model.error)
            : h.p.class("m-0 text-xs text-muted-foreground tabular-nums").children(
              model.file === null ? "Nothing chosen yet" : `${model.file.name} (${formatSize(model.file.size)})`
            )
        )
    })
})
