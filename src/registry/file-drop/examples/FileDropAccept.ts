import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { FileDrop } from "@effect/ui-kit"
import { Schema } from "effect"
import { FileDropHint, FileDropIcon, FileDropTitle, FileDropTrigger, FileDropZone } from "#ui/file-drop"

const FileDropAcceptMessage = UiSchema.TaggedEnum({
  PickedFiles: { names: Schema.Array(Schema.String) },
  RejectedFiles: { names: Schema.Array(Schema.String) }
})

const UploadIcon = <M>(h: Html.H<M>) =>
  h.el("svg")
    .attrs({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "aria-hidden": "true" })
    .children(h.el("path").attr("d", "M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"))

export const FileDropAccept = Html.component({
  name: "FileDropAccept",
  model: Schema.Struct({
    accepted: Schema.Array(Schema.String),
    rejected: Schema.Array(Schema.String)
  }),
  message: FileDropAcceptMessage
}).make({
  init: () => ({ accepted: [], rejected: [] }),
  update: {
    // On a mixed batch `Picked` comes first, so clearing here keeps that batch's rejections.
    PickedFiles: ($, { names }) => ({ accepted: [...$.model.accepted, ...names], rejected: [] }),
    RejectedFiles: ($, { names }) => $.evolve({ rejected: names })
  },
  view: (h, model) =>
    FileDrop(h, {
      // The same list filters drops and the browser's picker.
      props: { accept: ["image/*", ".pdf"], multiple: true },
      onEmit: {
        Picked: ({ files }) => FileDropAcceptMessage.PickedFiles({ names: files.map((file) => file.name) }),
        Rejected: ({ files }) => FileDropAcceptMessage.RejectedFiles({ names: files.map((file) => file.name) })
      },
      view: (fileDrop) =>
        h.div.class("mx-auto flex w-full max-w-sm flex-col gap-3").children(
          FileDropZone(h, fileDrop).children(
            FileDropIcon(h).children(UploadIcon(h)),
            FileDropTitle(h).children("Drop images or PDFs, or ", FileDropTrigger(h, fileDrop).children("browse")),
            FileDropHint(h).children("PNG, JPG, GIF, WebP or PDF")
          ),
          model.rejected.length > 0 &&
            h.p.class("m-0 text-xs text-destructive").attr("role", "alert").children(
              `Not an image or a PDF: ${model.rejected.join(", ")}`
            ),
          model.accepted.length > 0 &&
            h.ul.class("m-0 flex list-none flex-col gap-1 p-0").children(
              ...model.accepted.map((name, index) =>
                h.li.key(`${index}:${name}`).class("truncate rounded-md border px-3 py-2 text-[13px]").children(name)
              )
            )
        )
    })
})
