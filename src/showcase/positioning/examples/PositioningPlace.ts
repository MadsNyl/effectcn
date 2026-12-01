import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Positioning } from "@effect/ui-kit"
import { Schema } from "effect"

const PositioningPlaceMessage = UiSchema.TaggedEnum({
  UpdatedAnchorX: { value: Schema.String },
  UpdatedAnchorY: { value: Schema.String }
})

const boundary: Positioning.Rect = { x: 0, y: 0, width: 360, height: 220 }
const anchorSize: Positioning.Size = { width: 64, height: 28 }
const popup: Positioning.Size = { width: 140, height: 64 }

const options = Positioning.resolveOptions({ sideOffset: 6 }, { side: "bottom" })

const box = (rect: Positioning.Rect) => ({
  left: `${rect.x}px`,
  top: `${rect.y}px`,
  width: `${rect.width}px`,
  height: `${rect.height}px`
})

export const PositioningPlace = Html.component({
  name: "PositioningPlace",
  model: Schema.Struct({ x: Schema.Number, y: Schema.Number }),
  message: PositioningPlaceMessage
}).make({
  init: () => ({ x: 148, y: 60 }),
  update: {
    UpdatedAnchorX: ($, { value }) => $.evolve({ x: Number(value) }),
    UpdatedAnchorY: ($, { value }) => $.evolve({ y: Number(value) })
  },
  view: (h, model) => {
    const anchor = { ...anchorSize, x: model.x, y: model.y }
    // `place` reads no DOM: rectangles in, a position out. It runs on the server too.
    const result = Positioning.place({
      anchor,
      popup,
      arrow: null,
      boundary,
      anchorClip: boundary,
      rtl: false,
      options
    })
    return h.div.class("flex flex-col items-start gap-4").children(
      h.div.class("relative rounded-lg border bg-muted/40 font-mono text-[11px]").style(box(boundary)).children(
        h.div
          .class("absolute flex items-center justify-center rounded-sm border border-dashed border-input bg-background text-muted-foreground")
          .style(box(anchor))
          .children("anchor"),
        h.div
          .class("absolute flex items-center justify-center rounded-md border bg-popover shadow-float")
          .style(box({ ...popup, x: result.x, y: result.y }))
          .children(`${result.side} · ${result.align}`)
      ),
      h.div.class("grid w-[360px] grid-cols-2 gap-4").children(
        h.label.class("grid gap-1.5 text-xs text-muted-foreground tabular-nums").children(
          `anchor.x ${model.x}`,
          h.input
            .class("accent-brand")
            .attrs({ type: "range", min: "0", max: String(boundary.width - anchorSize.width) })
            .value(String(model.x))
            .on("input", ({ value }) => PositioningPlaceMessage.UpdatedAnchorX({ value }))
        ),
        h.label.class("grid gap-1.5 text-xs text-muted-foreground tabular-nums").children(
          `anchor.y ${model.y}`,
          h.input
            .class("accent-brand")
            .attrs({ type: "range", min: "0", max: String(boundary.height - anchorSize.height) })
            .value(String(model.y))
            .on("input", ({ value }) => PositioningPlaceMessage.UpdatedAnchorY({ value }))
        )
      ),
      h.pre.class("rounded-md bg-muted px-3 py-2 font-mono text-xs").children(
        `place() → { x: ${Math.round(result.x)}, y: ${Math.round(result.y)}, side: "${result.side}", align: "${result.align}" }`
      )
    )
  }
})
