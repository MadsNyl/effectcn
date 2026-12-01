import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { FileDrop } from "@effect/ui-kit"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { FileDropButton } from "#ui/file-drop"

const FileDropCompactMessage = UiSchema.TaggedEnum({
  PickedFile: { name: Schema.String },
  ClickedRemove: {}
})

const PaperclipIcon = <M>(h: Html.H<M>) =>
  h.el("svg")
    .attrs({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "aria-hidden": "true" })
    .children(
      h.el("path").attr(
        "d",
        "M21 11.5l-8.6 8.6a5.5 5.5 0 0 1-7.8-7.8l8.6-8.6a3.7 3.7 0 0 1 5.2 5.2l-8.6 8.6a1.8 1.8 0 0 1-2.6-2.6l7.9-7.9"
      )
    )

const CloseIcon = <M>(h: Html.H<M>) =>
  h.el("svg")
    .attrs({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "aria-hidden": "true" })
    .children(h.el("path").attr("d", "M6 6l12 12M18 6L6 18"))

export const FileDropCompact = Html.component({
  name: "FileDropCompact",
  model: Schema.Struct({ name: Schema.NullOr(Schema.String) }),
  message: FileDropCompactMessage
}).make({
  init: () => ({ name: null }),
  update: {
    PickedFile: ($, { name }) => $.evolve({ name }),
    ClickedRemove: ($) => $.evolve({ name: null })
  },
  view: (h, model) =>
    FileDrop(h, {
      onEmit: {
        Picked: ({ files: [file] }) => file === undefined ? undefined : FileDropCompactMessage.PickedFile({ name: file.name }),
        Rejected: () => undefined
      },
      view: (fileDrop) =>
        h.div.class("flex flex-wrap items-center gap-2.5").children(
          FileDropButton(h, fileDrop).children(PaperclipIcon(h), "Attach file"),
          model.name === null
            ? h.span.class("text-xs text-muted-foreground").children("No file attached")
            : h.span.class("inline-flex items-center gap-1 rounded-md bg-secondary py-0.5 ps-2.5 pe-0.5 text-[13px]")
              .children(
                h.span.class("max-w-48 truncate").children(model.name),
                Button(h, { variant: "ghost", size: "icon-sm", onPress: FileDropCompactMessage.ClickedRemove() })
                  .attr("aria-label", `Remove ${model.name}`)
                  .children(CloseIcon(h))
              )
        )
    })
})
