import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { FileDrop } from "@effect/ui-kit"
import { Array as Arr, Schema } from "effect"
import { Button } from "#ui/button"
import { FileDropHint, FileDropIcon, FileDropTitle, FileDropTrigger, FileDropZone } from "#ui/file-drop"

const PickedFile = Schema.Struct({ name: Schema.String, size: Schema.Number })

const FileDropMultipleMessage = UiSchema.TaggedEnum({
  PickedFiles: { files: Schema.Array(PickedFile) },
  ClickedRemove: { index: Schema.Number },
  ClickedClear: {}
})

const UploadIcon = <M>(h: Html.H<M>) =>
  h.el("svg")
    .attrs({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "aria-hidden": "true" })
    .children(h.el("path").attr("d", "M12 16V4M7 9l5-5 5 5M4 16v3a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-3"))

const CloseIcon = <M>(h: Html.H<M>) =>
  h.el("svg")
    .attrs({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "aria-hidden": "true" })
    .children(h.el("path").attr("d", "M6 6l12 12M18 6L6 18"))

const formatSize = (bytes: number) =>
  bytes < 1024
    ? `${bytes} B`
    : bytes < 1024 * 1024
    ? `${(bytes / 1024).toFixed(1)} KB`
    : `${(bytes / 1024 / 1024).toFixed(1)} MB`

export const FileDropMultiple = Html.component({
  name: "FileDropMultiple",
  model: Schema.Struct({ files: Schema.Array(PickedFile) }),
  message: FileDropMultipleMessage
}).make({
  init: () => ({
    files: [
      { name: "brief.pdf", size: 248_113 },
      { name: "wireframes.fig", size: 3_402_911 }
    ]
  }),
  update: {
    PickedFiles: ($, { files }) => $.evolve({ files: Arr.appendAll(files) }),
    ClickedRemove: ($, { index }) => $.evolve({ files: Arr.remove(index) }),
    ClickedClear: ($) => $.evolve({ files: [] })
  },
  view: (h, model) =>
    FileDrop(h, {
      props: { multiple: true },
      onEmit: {
        Picked: ({ files }) =>
          FileDropMultipleMessage.PickedFiles({ files: files.map(({ name, size }) => ({ name, size })) }),
        Rejected: () => undefined
      },
      view: (fileDrop) =>
        h.div.class("mx-auto flex w-full max-w-sm flex-col gap-3").children(
          FileDropZone(h, fileDrop).children(
            FileDropIcon(h).children(UploadIcon(h)),
            FileDropTitle(h).children("Drag files here, or ", FileDropTrigger(h, fileDrop).children("browse")),
            FileDropHint(h).children("Add as many as you need")
          ),
          model.files.length > 0 &&
            h.ul.class("m-0 flex list-none flex-col gap-1 p-0").children(
              ...model.files.map(({ name, size }, index) =>
                h.li.key(`${index}:${name}`)
                  .class("flex items-center gap-2 rounded-md border py-1 ps-3 pe-1 text-[13px]")
                  .children(
                    h.span.class("min-w-0 flex-1 truncate").children(name),
                    h.span.class("text-xs text-muted-foreground tabular-nums").children(formatSize(size)),
                    Button(h, {
                      variant: "ghost",
                      size: "icon-sm",
                      onPress: FileDropMultipleMessage.ClickedRemove({ index })
                    }).attr("aria-label", `Remove ${name}`).children(CloseIcon(h))
                  )
              )
            ),
          model.files.length > 0 &&
            h.div.class("flex items-center justify-between").children(
              h.span.class("text-xs text-muted-foreground tabular-nums").children(
                model.files.length === 1 ? "1 file" : `${model.files.length} files`
              ),
              Button(h, { variant: "ghost", size: "sm", onPress: FileDropMultipleMessage.ClickedClear() }).children(
                "Clear all"
              )
            )
        )
    })
})
