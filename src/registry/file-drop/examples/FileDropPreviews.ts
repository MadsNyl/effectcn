import { Command, UiSchema } from "@effect/ui"
import { Html, HtmlFiles } from "@effect/ui/html"
import { FileDrop } from "@effect/ui-kit"
import { Array as Arr, Effect, Schema } from "effect"
import { FileDropHint, FileDropIcon, FileDropTitle, FileDropTrigger, FileDropZone } from "#ui/file-drop"

const FileDropPreviewsMessage = UiSchema.TaggedEnum({
  PickedImages: { files: Schema.Array(Schema.instanceOf(File)) },
  RejectedFiles: { count: Schema.Number },
  SucceededReadImage: { name: Schema.String, url: Schema.String },
  FailedReadImage: { name: Schema.String },
  ClickedRemove: { index: Schema.Number }
})

// The `File` travels in the message and the Command's args; the Model keeps the data URL.
const ReadImage = Command.make(
  "FileDropPreviews/ReadImage",
  { args: { file: Schema.instanceOf(File) } },
  ({ file }) =>
    HtmlFiles.readAsDataUrl(file).pipe(
      Effect.match({
        onSuccess: (url) => FileDropPreviewsMessage.SucceededReadImage({ name: file.name, url }),
        onFailure: () => FileDropPreviewsMessage.FailedReadImage({ name: file.name })
      })
    )
)

const ImageIcon = <M>(h: Html.H<M>) =>
  h.el("svg")
    .attrs({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "aria-hidden": "true" })
    .children(
      h.el("path").attr(
        "d",
        "M4 5h16a1 1 0 0 1 1 1v12a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V6a1 1 0 0 1 1-1zM3 16l5-5 4 4 3-3 6 6M15.5 9.5h.01"
      )
    )

const CloseIcon = <M>(h: Html.H<M>) =>
  h.el("svg")
    .attrs({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "aria-hidden": "true" })
    .children(h.el("path").attr("d", "M6 6l12 12M18 6L6 18"))

export const FileDropPreviews = Html.component({
  name: "FileDropPreviews",
  model: Schema.Struct({
    images: Schema.Array(Schema.Struct({ name: Schema.String, url: Schema.String })),
    error: Schema.NullOr(Schema.String)
  }),
  message: FileDropPreviewsMessage
}).make({
  init: () => ({ images: [], error: null }),
  update: {
    PickedImages: ($, { files }) => $.evolve({ error: null }).run(...files.map((file) => ReadImage.make({ file }))),
    RejectedFiles: ($, { count }) =>
      $.evolve({ error: count === 1 ? "1 file isn't an image." : `${count} files aren't images.` }),
    SucceededReadImage: ($, { name, url }) => $.evolve({ images: Arr.append({ name, url }) }),
    FailedReadImage: ($, { name }) => $.evolve({ error: `Couldn't read ${name}.` }),
    ClickedRemove: ($, { index }) => $.evolve({ images: Arr.remove(index) })
  },
  view: (h, model) =>
    FileDrop(h, {
      props: { accept: ["image/*"], multiple: true },
      onEmit: {
        Picked: ({ files }) => FileDropPreviewsMessage.PickedImages({ files }),
        Rejected: ({ files }) => FileDropPreviewsMessage.RejectedFiles({ count: files.length })
      },
      view: (fileDrop) =>
        h.div.class("mx-auto flex w-full max-w-sm flex-col gap-3").children(
          FileDropZone(h, fileDrop).children(
            FileDropIcon(h).children(ImageIcon(h)),
            FileDropTitle(h).children("Drop photos here, or ", FileDropTrigger(h, fileDrop).children("browse")),
            FileDropHint(h).children("Images only")
          ),
          model.error !== null && h.p.class("m-0 text-xs text-destructive").attr("role", "alert").children(model.error),
          model.images.length > 0 &&
            h.ul.class("m-0 grid list-none grid-cols-4 gap-2 p-0").children(
              ...model.images.map(({ name, url }, index) =>
                h.li.key(`${index}:${name}`)
                  .class("group relative aspect-square overflow-hidden rounded-md border bg-muted")
                  .children(
                    h.img.class("size-full object-cover").attrs({ src: url, alt: name }),
                    h.button
                      .class(
                        "absolute end-1 top-1 inline-grid size-5 place-items-center rounded-full bg-background/90 " +
                          "text-foreground opacity-0 shadow-sm transition-opacity duration-150 " +
                          "group-hover:opacity-100 focus-visible:opacity-100 [&_svg]:size-3"
                      )
                      .attrs({ type: "button", "aria-label": `Remove ${name}` })
                      .on("click", FileDropPreviewsMessage.ClickedRemove({ index }))
                      .children(CloseIcon(h))
                  )
              )
            )
        )
    })
})
