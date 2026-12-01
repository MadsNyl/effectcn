import { UiSchema, UiStruct } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Positioning } from "@effect/ui-kit"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { Positioner, PositionerPopup } from "#ui/positioning"

const PositioningPlaygroundMessage = UiSchema.TaggedEnum({
  PressedSide: { side: Positioning.Side },
  PressedAlign: { align: Positioning.Align },
  UpdatedSideOffset: { value: Schema.String },
  ChangedPlacement: { placement: Positioning.Placement }
})

export const PositioningPlayground = Html.component({
  name: "PositioningPlayground",
  model: Schema.Struct({
    side: Positioning.Side,
    align: Positioning.Align,
    sideOffset: Schema.Number,
    placement: Schema.NullOr(Positioning.Placement)
  }),
  message: PositioningPlaygroundMessage,
  restore: (model) => UiStruct.evolve(model, { placement: null })
}).make({
  init: () => ({ side: "top", align: "center", sideOffset: 8, placement: null }),
  update: {
    PressedSide: ($, { side }) => $.evolve({ side }),
    PressedAlign: ($, { align }) => $.evolve({ align }),
    UpdatedSideOffset: ($, { value }) => $.evolve({ sideOffset: Number(value) }),
    ChangedPlacement: ($, { placement }) => $.evolve({ placement })
  },
  view: (h, model) => {
    const anchorId = h.id("anchor")
    // With topLayer: false the positioner is an ordinary element, placed
    // against the frame, its nearest positioned ancestor.
    const args = Positioning.trackArgs(
      { side: model.side, align: model.align, sideOffset: model.sideOffset, topLayer: false },
      { side: "top", anchorSelector: `[id="${anchorId}"]` }
    )
    return h.div.class("flex w-full max-w-xl flex-col gap-4").children(
      h.div.class("flex flex-wrap items-center gap-1").attrs({ role: "group", "aria-label": "Side" }).children(
        Positioning.Side.literals.map((side) =>
          Button(h, {
            variant: side === model.side ? "secondary" : "ghost",
            size: "sm",
            onPress: PositioningPlaygroundMessage.PressedSide({ side })
          }).attr("aria-pressed", side === model.side ? "true" : "false").children(side)
        )
      ),
      h.div.class("flex flex-wrap items-center gap-1").attrs({ role: "group", "aria-label": "Align" }).children(
        Positioning.Align.literals.map((align) =>
          Button(h, {
            variant: align === model.align ? "secondary" : "ghost",
            size: "sm",
            onPress: PositioningPlaygroundMessage.PressedAlign({ align })
          }).attr("aria-pressed", align === model.align ? "true" : "false").children(align)
        ),
        h.label.class("ml-auto flex items-center gap-2 text-xs text-muted-foreground tabular-nums").children(
          `sideOffset ${model.sideOffset}px`,
          h.input
            .class("w-28 accent-brand")
            .attrs({ type: "range", min: "0", max: "24" })
            .value(String(model.sideOffset))
            .on("input", ({ value }) => PositioningPlaygroundMessage.UpdatedSideOffset({ value }))
        )
      ),
      h.div.class("relative flex h-64 items-center justify-center overflow-hidden rounded-lg border bg-muted/40").children(
        h.div
          .id(anchorId)
          .class("flex h-12 w-28 items-center justify-center rounded-md border border-dashed border-input bg-background text-xs text-muted-foreground")
          .children("Anchor"),
        Positioner(h, {
          args,
          open: true,
          placement: model.placement,
          onPlacement: (placement) => PositioningPlaygroundMessage.ChangedPlacement({ placement })
        }).children(
          PositionerPopup(h, { size: "sm" }).children(
            `${model.placement?.side ?? model.side} · ${model.placement?.align ?? model.align}`
          )
        )
      )
    )
  }
})
