import { Html } from "@effect/ui/html"
import { FileDrop } from "@effect/ui-kit"
import { Schema } from "effect"
import { FileDropHint, FileDropTitle, FileDropTrigger, FileDropZone } from "#ui/file-drop"

export const FileDropDisabled = Html.component({
  name: "FileDropDisabled",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    FileDrop(h, {
      // Disabled still takes the drop, so the browser doesn't open the file in the tab.
      props: { disabled: true },
      view: (fileDrop) =>
        FileDropZone(h, fileDrop, { class: "mx-auto max-w-sm" }).children(
          FileDropTitle(h).children("Uploads are closed. ", FileDropTrigger(h, fileDrop).children("Browse")),
          FileDropHint(h).children("The storage quota is used up")
        )
    })
})
