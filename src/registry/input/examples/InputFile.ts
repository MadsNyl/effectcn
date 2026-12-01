import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { inputVariants } from "#ui/input"

const InputFileMessage = UiSchema.TaggedEnum({
  ChoseFiles: { names: Schema.Array(Schema.String) }
})

export const InputFile = Html.component({
  name: "InputFile",
  model: Schema.Struct({ names: Schema.Array(Schema.String) }),
  message: InputFileMessage
}).make({
  init: () => ({ names: [] }),
  update: {
    ChoseFiles: ($, { names }) => $.evolve({ names })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-90 flex-col gap-3.5").children(
      h.div.children(
        h.label.class("mb-1.5 block text-[13px] font-medium").attr("for", "input-file").children("Attachments"),
        // A file input has no value to control, so it is a plain h.input with the same class.
        h.input.class(inputVariants())
          .attrs({ id: "input-file", type: "file", multiple: "" })
          .on("change", ({ files }) => InputFileMessage.ChoseFiles({ names: files.map((file) => file.name) })),
        h.p.class("mt-1.5 text-xs text-muted-foreground data-[invalid]:text-destructive").children(
          model.names.length === 0 ? "No file chosen" : model.names.join(", ")
        )
      )
    )
})
