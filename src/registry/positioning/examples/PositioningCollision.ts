import { UiSchema, UiStruct } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Positioning } from "@effect/ui-kit"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { Positioner, PositionerPopup } from "#ui/positioning"

const Avoidance = Schema.Literals(["flip", "shift", "none"])

const PositioningCollisionMessage = UiSchema.TaggedEnum({
  PressedAvoidance: { avoidance: Avoidance },
  ChangedPlacement: { placement: Positioning.Placement }
})

const notes = {
  flip: "Moves to the opposite side when it would leave the box.",
  shift: "Keeps its side and slides over the anchor to stay inside.",
  none: "Stays where it was asked to be, and is clipped."
} as const

export const PositioningCollision = Html.component({
  name: "PositioningCollision",
  model: Schema.Struct({ avoidance: Avoidance, placement: Schema.NullOr(Positioning.Placement) }),
  message: PositioningCollisionMessage,
  restore: (model) => UiStruct.evolve(model, { placement: null })
}).make({
  init: () => ({ avoidance: "flip", placement: null }),
  update: {
    PressedAvoidance: ($, { avoidance }) => $.evolve({ avoidance }),
    ChangedPlacement: ($, { placement }) => $.evolve({ placement })
  },
  view: (h, model) => {
    const anchorId = h.id("anchor")
    // Drawn in place, "clipping-ancestors" is the part of the scrolling box
    // that shows, so the popup collides with the box and not the window.
    const args = Positioning.trackArgs(
      {
        sideOffset: 8,
        topLayer: false,
        collisionAvoidance: { side: model.avoidance, align: "shift", fallbackAxisSide: "none" }
      },
      { side: "bottom", anchorSelector: `[id="${anchorId}"]` }
    )
    return h.div.class("flex w-full max-w-md flex-col gap-3").children(
      h.div
        .class("flex flex-wrap items-center gap-1")
        .attrs({ role: "group", "aria-label": "When the popup doesn't fit" })
        .children(
          Avoidance.literals.map((avoidance) =>
            Button(h, {
              variant: avoidance === model.avoidance ? "secondary" : "ghost",
              size: "sm",
              onPress: PositioningCollisionMessage.PressedAvoidance({ avoidance })
            }).attr("aria-pressed", avoidance === model.avoidance ? "true" : "false").children(avoidance)
          )
        ),
      h.div
        .class("relative h-64 overflow-auto rounded-lg border bg-muted/40")
        .attrs({ tabindex: "0", role: "group", "aria-label": "Scrolling box" })
        .children(
          h.div.class("flex h-[26rem] w-[150%] items-center justify-center").children(
            h.div
              .id(anchorId)
              .class("flex h-12 w-28 items-center justify-center rounded-md border border-dashed border-input bg-background text-xs text-muted-foreground")
              .children("Scroll me")
          ),
          Positioner(h, {
            args,
            open: true,
            placement: model.placement,
            onPlacement: (placement) => PositioningCollisionMessage.ChangedPlacement({ placement })
          }).children(
            PositionerPopup(h, { size: "sm", class: "grid h-20 w-40 place-items-center" }).children(
              `side: ${model.placement?.side ?? args.options.side}`
            )
          )
        ),
      h.p.class("text-xs text-muted-foreground").children(
        model.placement?.anchorHidden === true
          ? "The anchor is out of view, so the popup hides."
          : notes[model.avoidance]
      )
    )
  }
})
