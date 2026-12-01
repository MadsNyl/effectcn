import { UiSchema, UiStruct } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Positioning } from "@effect/ui-kit"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { Positioner, PositionerPopup } from "#ui/positioning"

const PositioningBasicMessage = UiSchema.TaggedEnum({
  PressedShare: {},
  PressedDone: {},
  ChangedPlacement: { placement: Positioning.Placement }
})

export const PositioningBasic = Html.component({
  name: "PositioningBasic",
  model: Schema.Struct({ open: Schema.Boolean, placement: Schema.NullOr(Positioning.Placement) }),
  message: PositioningBasicMessage,
  // A placement is a measurement: after Back the mount reports it again.
  restore: (model) => UiStruct.evolve(model, { placement: null })
}).make({
  init: () => ({ open: false, placement: null }),
  update: {
    PressedShare: ($) => $.evolve({ open: (open) => !open }),
    PressedDone: ($) => $.evolve({ open: false }),
    ChangedPlacement: ($, { placement }) => $.evolve({ placement })
  },
  view: (h, model) => {
    const anchorId = h.id("anchor")
    const args = Positioning.trackArgs(
      { align: "start", sideOffset: 8 },
      { side: "bottom", anchorSelector: `[id="${anchorId}"]` }
    )
    return h.div.children(
      Button(h, { variant: "outline", onPress: PositioningBasicMessage.PressedShare() })
        .id(anchorId)
        .attr("aria-expanded", model.open ? "true" : "false")
        .children("Share"),
      Positioner(h, {
        args,
        open: model.open,
        placement: model.placement,
        onPlacement: (placement) => PositioningBasicMessage.ChangedPlacement({ placement })
      }).children(
        PositionerPopup(h, { class: "grid w-64 gap-1" }).attrs({ role: "dialog", "aria-label": "Share" }).children(
          h.strong.class("font-semibold").children("Share this page"),
          h.p.class("mb-2 text-muted-foreground").children("Anyone with the link can view it."),
          Button(h, { size: "sm", class: "justify-self-start", onPress: PositioningBasicMessage.PressedDone() })
            .children("Done")
        )
      )
    )
  }
})
