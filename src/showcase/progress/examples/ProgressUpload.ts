import { Subscription, UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Progress } from "@effect/ui-kit"
import { Schema, Stream } from "effect"
import { Button } from "#ui/button"
import { ProgressIndicator, ProgressLabel, ProgressRoot, ProgressTrack, ProgressValue } from "#ui/progress"

const ProgressUploadMessage = UiSchema.TaggedEnum({ Ticked: {}, PressedRestart: {} })

export const ProgressUpload = Html.component({
  name: "ProgressUpload",
  model: Schema.Struct({ sent: Schema.Number }),
  message: ProgressUploadMessage
}).make({
  init: () => ({ sent: 12 }),
  update: {
    Ticked: ($) => $.evolve({ sent: (sent) => Math.min(100, sent + 4) }),
    PressedRestart: ($) => $.evolve({ sent: 0 })
  },
  subscriptions: ({ model }) => [
    model.sent < 100 &&
    Subscription.make("tick", Stream.tick("300 millis").pipe(Stream.as(ProgressUploadMessage.Ticked())))
  ],
  view: (h, model) =>
    h.div.class("flex w-full max-w-sm flex-col gap-4").children(
      Progress(h, {
        props: { value: model.sent },
        view: (progress) =>
          ProgressRoot(h, progress).children(
            ProgressLabel(h, progress).children(
              progress.status === "complete" ? "Uploaded" : "Uploading report.pdf"
            ),
            ProgressValue(h, progress),
            ProgressTrack(h, progress).children(
              ProgressIndicator(h, progress)
            )
          )
      }),
      h.div.class("flex items-center gap-2").children(
        Button(h, { variant: "outline", size: "sm", onPress: ProgressUploadMessage.PressedRestart() })
          .children("Restart")
      )
    )
})
