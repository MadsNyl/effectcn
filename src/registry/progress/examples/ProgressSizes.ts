import { Html } from "@effect/ui/html"
import { Progress } from "@effect/ui-kit"
import { Schema } from "effect"
import { ProgressIndicator, ProgressLabel, ProgressRoot, ProgressTrack, ProgressValue } from "#ui/progress"

const sizes = [
  { size: "sm", value: 30 },
  { size: "md", value: 55 },
  { size: "lg", value: 80 }
] as const

export const ProgressSizes = Html.component({
  name: "ProgressSizes",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("flex w-full max-w-sm flex-col gap-6").children(
      sizes.map(({ size, value }) =>
        Progress(h, {
          key: size,
          props: { value },
          view: (progress) =>
            ProgressRoot(h, progress, { size }).children(
              ProgressLabel(h, progress).children(size),
              ProgressValue(h, progress),
              ProgressTrack(h, progress).children(
                ProgressIndicator(h, progress)
              )
            )
        })
      )
    )
})
