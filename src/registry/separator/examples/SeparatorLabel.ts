import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { Separator } from "#ui/separator"

const SeparatorLabelMessage = UiSchema.TaggedEnum({ PressedEmail: {}, PressedGitHub: {} })

export const SeparatorLabel = Html.component({
  name: "SeparatorLabel",
  model: Schema.Struct({ provider: Schema.NullOr(Schema.String) }),
  message: SeparatorLabelMessage
}).make({
  init: () => ({ provider: null }),
  update: {
    PressedEmail: ($) => $.evolve({ provider: "email" }),
    PressedGitHub: ($) => $.evolve({ provider: "GitHub" })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-xs flex-col gap-4").children(
      Button(h, { onPress: SeparatorLabelMessage.PressedEmail() }).children("Continue with email"),
      Separator(h, { variant: "label" }).children("or"),
      Button(h, { variant: "outline", onPress: SeparatorLabelMessage.PressedGitHub() }).children("Continue with GitHub"),
      h.p.class("m-0 text-center text-xs text-muted-foreground").children(
        model.provider === null ? "Not signed in" : `Signing in with ${model.provider}`
      )
    )
})
