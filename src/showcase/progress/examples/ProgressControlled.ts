import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Progress } from "@effect/ui-kit"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { ProgressIndicator, ProgressRoot, ProgressTrack } from "#ui/progress"

const ProgressControlledMessage = UiSchema.TaggedEnum({ PressedDecrease: {}, PressedIncrease: {} })

export const ProgressControlled = Html.component({
  name: "ProgressControlled",
  model: Schema.Struct({ value: Schema.Number }),
  message: ProgressControlledMessage
}).make({
  init: () => ({ value: 40 }),
  update: {
    PressedDecrease: ($) => $.evolve({ value: (value) => Math.max(0, value - 10) }),
    PressedIncrease: ($) => $.evolve({ value: (value) => Math.min(100, value + 10) })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-sm flex-col gap-4").children(
      // Without a label part, the root needs a name of its own.
      Progress(h, {
        props: { value: model.value },
        view: (progress) =>
          ProgressRoot(h, progress).attr("aria-label", "Profile completed").children(
            ProgressTrack(h, progress).children(
              ProgressIndicator(h, progress)
            )
          )
      }),
      h.div.class("flex items-center gap-2").children(
        Button(h, { variant: "outline", size: "sm", onPress: ProgressControlledMessage.PressedDecrease() })
          .children("-10"),
        Button(h, { variant: "outline", size: "sm", onPress: ProgressControlledMessage.PressedIncrease() })
          .children("+10"),
        h.span.class("text-xs text-muted-foreground tabular-nums").children(`${model.value}%`)
      )
    )
})
