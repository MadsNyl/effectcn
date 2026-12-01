import { UiSchema, UiStruct } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Positioning } from "@effect/ui-kit"
import { Schema } from "effect"
import { Positioner, PositionerPopup } from "#ui/positioning"

const PositioningPointMessage = UiSchema.TaggedEnum({
  RightClickedArea: { x: Schema.Number, y: Schema.Number },
  ToggledPopup: { open: Schema.Boolean },
  ClickedItem: { item: Schema.String },
  ChangedPlacement: { placement: Positioning.Placement }
})

const items = ["Copy", "Paste", "Duplicate", "Delete"]

export const PositioningPoint = Html.component({
  name: "PositioningPoint",
  model: Schema.Struct({
    point: Schema.NullOr(Schema.Struct({ x: Schema.Number, y: Schema.Number })),
    picked: Schema.NullOr(Schema.String),
    placement: Schema.NullOr(Positioning.Placement)
  }),
  message: PositioningPointMessage,
  restore: (model) => UiStruct.evolve(model, { point: null, placement: null })
}).make({
  init: () => ({ point: null, picked: null, placement: null }),
  update: {
    RightClickedArea: ($, { x, y }) => $.evolve({ point: { x, y } }),
    // An auto popover is the browser's to close, on Escape or a press
    // outside, and the Model follows its `toggle`.
    ToggledPopup: ($, { open }) => (open ? $.model : $.evolve({ point: null })),
    ClickedItem: ($, { item }) => $.evolve({ point: null, picked: item }),
    ChangedPlacement: ($, { placement }) => $.evolve({ placement })
  },
  view: (h, model) => {
    const areaId = h.id("area")
    // The anchor is a rectangle with no size at the pointer. Nothing moves
    // it, so the positioner is fixed.
    const args = Positioning.trackArgs(
      {
        side: "bottom",
        align: "start",
        positionMethod: "fixed",
        ...(model.point === null ? {} : { anchor: { ...model.point, width: 0, height: 0 } })
      },
      { side: "bottom", anchorSelector: `[id="${areaId}"]` }
    )
    return h.div.class("flex w-full max-w-md flex-col gap-3").children(
      h.div
        .id(areaId)
        .class("flex h-44 items-center justify-center rounded-lg border border-dashed border-input text-[13px] text-muted-foreground select-none")
        .on("contextmenu", ({ x, y }) => PositioningPointMessage.RightClickedArea({ x, y }), {
          preventDefault: true
        })
        .children("Right-click anywhere in here"),
      h.p.class("text-xs text-muted-foreground").children(
        model.picked === null ? "Nothing picked yet." : `Picked ${model.picked}.`
      ),
      Positioner(h, {
        args,
        open: model.point !== null,
        popover: "auto",
        placement: model.placement,
        onPlacement: (placement) => PositioningPointMessage.ChangedPlacement({ placement })
      })
        .on("toggle", ({ open }) => PositioningPointMessage.ToggledPopup({ open }))
        .children(
          PositionerPopup(h, { class: "grid min-w-36 p-1" }).attr("role", "menu").children(
            items.map((item) =>
              h.button
                .class("rounded-sm px-2.5 py-1.5 text-left transition-colors duration-150 hover:bg-accent focus-visible:bg-accent")
                .attr("role", "menuitem")
                .on("click", PositioningPointMessage.ClickedItem({ item }))
                .children(item)
            )
          )
        )
    )
  }
})
