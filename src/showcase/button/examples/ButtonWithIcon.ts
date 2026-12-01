import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Button } from "#ui/button"

const ButtonWithIconMessage = UiSchema.TaggedEnum({
  PressedNewBranch: {},
  PressedDownload: {},
  PressedContinue: {}
})

export const ButtonWithIcon = Html.component({
  name: "ButtonWithIcon",
  model: Schema.Struct({ last: Schema.NullOr(Schema.String) }),
  message: ButtonWithIconMessage
}).make({
  init: () => ({ last: null }),
  update: {
    PressedNewBranch: ($) => $.evolve({ last: "New branch" }),
    PressedDownload: ($) => $.evolve({ last: "Download" }),
    PressedContinue: ($) => $.evolve({ last: "Continue" })
  },
  view: (h, model) => {
    const icon = (d: string) =>
      h.el("svg")
        .attrs({
          viewBox: "0 0 24 24",
          fill: "none",
          stroke: "currentColor",
          "stroke-width": "2",
          "stroke-linecap": "round",
          "stroke-linejoin": "round",
          "aria-hidden": "true"
        })
        .children(h.el("path").attr("d", d))

    return h.div.class("flex flex-col items-center gap-4").children(
      h.div.class("flex flex-wrap items-center justify-center gap-2.5").children(
        Button(h, { onPress: ButtonWithIconMessage.PressedNewBranch() }).children(
          icon("M6 3v12M18 9a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM6 21a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM18 9a9 9 0 0 1-9 9"),
          "New branch"
        ),
        Button(h, { variant: "outline", onPress: ButtonWithIconMessage.PressedDownload() }).children(
          icon("M12 3v12M7 10l5 5 5-5M5 21h14"),
          "Download"
        ),
        Button(h, { variant: "secondary", onPress: ButtonWithIconMessage.PressedContinue() }).children(
          "Continue",
          icon("M5 12h14M13 6l6 6-6 6")
        )
      ),
      h.p.class("text-xs text-muted-foreground").children(
        model.last === null ? "Press a button" : `Pressed ${model.last}`
      )
    )
  }
})
