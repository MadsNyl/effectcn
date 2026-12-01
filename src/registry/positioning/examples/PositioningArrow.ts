import { UiSchema, UiStruct } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Positioning } from "@effect/ui-kit"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { Positioner, PositionerArrow, PositionerPopup } from "#ui/positioning"

const Side = Schema.Literals(["top", "right", "bottom", "left"])

const PositioningArrowMessage = UiSchema.TaggedEnum({
  PressedSide: { side: Side },
  PressedAlign: { align: Positioning.Align },
  ChangedPlacement: { placement: Positioning.Placement }
})

export const PositioningArrow = Html.component({
  name: "PositioningArrow",
  model: Schema.Struct({
    side: Side,
    align: Positioning.Align,
    placement: Schema.NullOr(Positioning.Placement)
  }),
  message: PositioningArrowMessage,
  restore: (model) => UiStruct.evolve(model, { placement: null })
}).make({
  init: () => ({ side: "top", align: "center", placement: null }),
  update: {
    PressedSide: ($, { side }) => $.evolve({ side }),
    PressedAlign: ($, { align }) => $.evolve({ align }),
    ChangedPlacement: ($, { placement }) => $.evolve({ placement })
  },
  view: (h, model) => {
    const anchorId = h.id("anchor")
    const arrowId = h.id("arrow")
    // The mount measures the arrow by its id and keeps it arrowPadding from the popup's corners.
    const args = Positioning.trackArgs(
      { side: model.side, align: model.align, sideOffset: 10, arrowPadding: 10, topLayer: false },
      { side: "top", anchorSelector: `[id="${anchorId}"]`, arrowId }
    )
    return h.div.class("flex w-full max-w-xl flex-col gap-4").children(
      h.div.class("flex flex-wrap items-center gap-1").children(
        Side.literals.map((side) =>
          Button(h, {
            variant: side === model.side ? "secondary" : "ghost",
            size: "sm",
            onPress: PositioningArrowMessage.PressedSide({ side })
          }).attr("aria-pressed", side === model.side ? "true" : "false").children(side)
        ),
        h.span.class("mx-2 h-4 w-px bg-border"),
        Positioning.Align.literals.map((align) =>
          Button(h, {
            variant: align === model.align ? "secondary" : "ghost",
            size: "sm",
            onPress: PositioningArrowMessage.PressedAlign({ align })
          }).attr("aria-pressed", align === model.align ? "true" : "false").children(align)
        )
      ),
      h.div.class("relative flex h-64 items-center justify-center overflow-hidden rounded-lg border bg-muted/40").children(
        h.div
          .id(anchorId)
          .class("flex size-8 items-center justify-center rounded-full border border-input bg-background text-xs font-medium")
          .children("?"),
        Positioner(h, {
          args,
          open: true,
          placement: model.placement,
          onPlacement: (placement) => PositioningArrowMessage.ChangedPlacement({ placement })
        }).children(
          PositionerPopup(h, { size: "sm", class: "w-44" }).children(
            "The arrow points at the middle of the anchor.",
            PositionerArrow(h, {
              id: arrowId,
              side: model.placement?.side ?? args.options.side,
              uncentered: model.placement?.arrowUncentered
            })
          )
        )
      )
    )
  }
})
