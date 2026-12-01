import { Command, UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Effect, Schema } from "effect"
import { Button } from "#ui/button"

const ButtonLoadingMessage = UiSchema.TaggedEnum({
  PressedSave: {},
  CompletedSaveChanges: {}
})

const SaveChanges = Command.make("SaveChanges", { args: {} }, () =>
  Effect.sleep("1500 millis").pipe(
    Effect.as(ButtonLoadingMessage.CompletedSaveChanges())
  ))

export const ButtonLoading = Html.component({
  name: "ButtonLoading",
  model: Schema.Struct({ saving: Schema.Boolean, saves: Schema.Number }),
  message: ButtonLoadingMessage
}).make({
  init: () => ({ saving: false, saves: 0 }),
  update: {
    PressedSave: ($) =>
      $.model.saving
        ? $.model
        : $.evolve({ saving: true }).run(SaveChanges.make({})),
    CompletedSaveChanges: ($) =>
      $.evolve({ saving: false, saves: (saves) => saves + 1 })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-4").children(
      // `loading` disables the button but keeps it focusable, so a keyboard user isn't dropped.
      Button(h, { loading: model.saving, onPress: ButtonLoadingMessage.PressedSave() })
        .attr("aria-busy", model.saving ? "true" : undefined)
        .children(model.saving ? "Saving" : "Save changes"),
      h.p.class("text-xs text-muted-foreground tabular-nums").attr("aria-live", "polite").children(
        model.saving
          ? "Saving your changes"
          : model.saves === 0
          ? "Nothing saved yet"
          : `Saved ${model.saves} times`
      )
    )
})
