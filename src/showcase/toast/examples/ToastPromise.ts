import { Command, UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { ToastProvider } from "@effect/ui-kit"
import { Effect, Schema } from "effect"
import { Button } from "#ui/button"
import { Toaster } from "#ui/toast"

const ToastPromiseUploadMessage = UiSchema.TaggedEnum({
  PressedUpload: { fails: Schema.Boolean },
  SucceededUploadReport: { id: Schema.String },
  FailedUploadReport: { id: Schema.String }
})

const UploadReport = Command.make(
  "UploadReport",
  { args: { id: Schema.String, fails: Schema.Boolean } },
  ({ fails, id }) =>
    Effect.sleep("2 seconds").pipe(
      Effect.as(
        fails
          ? ToastPromiseUploadMessage.FailedUploadReport({ id })
          : ToastPromiseUploadMessage.SucceededUploadReport({ id })
      )
    )
)

const ToastPromiseUpload = Html.component({
  name: "ToastPromiseUpload",
  model: Schema.Struct({ uploads: Schema.Number }),
  message: ToastPromiseUploadMessage
}).make({
  init: () => ({ uploads: 0 }),
  update: {
    // A loading toast never times out. The update below gives it a type
    // that does, and its timer starts then.
    PressedUpload: ($, { fails }) => {
      const id = `upload-${$.model.uploads}`
      return $.evolve({ uploads: (uploads) => uploads + 1 })
        .send(ToastProvider, {
          _tag: "RequestedAdd",
          toast: { id, type: "loading", title: "Uploading report.pdf…" }
        })
        .run(UploadReport.make({ id, fails }))
    },
    SucceededUploadReport: ($, { id }) =>
      $.send(ToastProvider, {
        _tag: "RequestedUpdate",
        id,
        type: "success",
        title: "Report uploaded",
        description: "report.pdf is in Documents."
      }),
    FailedUploadReport: ($, { id }) =>
      $.send(ToastProvider, {
        _tag: "RequestedUpdate",
        id,
        type: "error",
        title: "Upload failed",
        description: "The server didn't answer in time."
      })
  },
  view: (h) =>
    h.div.class("flex flex-wrap items-center justify-center gap-2.5").children(
      Button(h, { variant: "outline", onPress: ToastPromiseUploadMessage.PressedUpload({ fails: false }) }).children(
        "Upload"
      ),
      Button(h, { variant: "outline", onPress: ToastPromiseUploadMessage.PressedUpload({ fails: true }) }).children(
        "Upload and fail"
      )
    )
})

export const ToastPromise = Html.component({
  name: "ToastPromise",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    ToastProvider(h, {
      view: (toastProvider) => h.div(ToastPromiseUpload(h, {}), Toaster(h, toastProvider))
    })
})
