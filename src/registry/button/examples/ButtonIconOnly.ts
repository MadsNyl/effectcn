import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Button } from "#ui/button"

const ButtonIconOnlyMessage = UiSchema.TaggedEnum({ PressedAction: { action: Schema.String } })

const actions = [
  { action: "Add", variant: "default", size: "icon", d: "M12 5v14M5 12h14" },
  { action: "Edit", variant: "outline", size: "icon", d: "M4 20h4L19 9l-4-4L4 16v4zM13.5 6.5l4 4" },
  {
    action: "Share",
    variant: "secondary",
    size: "icon",
    d: "M12 15V3M8 7l4-4 4 4M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2v-7"
  },
  { action: "More", variant: "ghost", size: "icon", d: "M5 12h.01M12 12h.01M19 12h.01" },
  { action: "Delete", variant: "destructive", size: "icon", d: "M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" },
  { action: "Close", variant: "outline", size: "icon-sm", d: "M6 6l12 12M18 6L6 18" }
] as const

export const ButtonIconOnly = Html.component({
  name: "ButtonIconOnly",
  model: Schema.Struct({ last: Schema.NullOr(Schema.String) }),
  message: ButtonIconOnlyMessage
}).make({
  init: () => ({ last: null }),
  update: {
    PressedAction: ($, { action }) => $.evolve({ last: action })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-4").children(
      h.div.class("flex flex-wrap items-center justify-center gap-2.5").children(
        ...actions.map(({ action, d, size, variant }) =>
          // An icon has no text, so the button takes its name from aria-label.
          Button(h, { variant, size, onPress: ButtonIconOnlyMessage.PressedAction({ action }) })
            .attr("aria-label", action)
            .children(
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
            )
        )
      ),
      h.p.class("text-xs text-muted-foreground").children(
        model.last === null ? "Press a button" : `Pressed ${model.last}`
      )
    )
})
