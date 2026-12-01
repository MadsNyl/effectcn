import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { PreviewCard, PreviewCardSide } from "@effect/ui-kit"
import { Schema } from "effect"
import { PreviewCardArrow, PreviewCardLink, PreviewCardPopup, PreviewCardPositioner } from "#ui/preview-card"

const PreviewCardSidesMessage = UiSchema.TaggedEnum({
  RequestedOpenPreviewCard: { side: PreviewCardSide },
  RequestedClosePreviewCard: { side: PreviewCardSide }
})

const sides = ["left", "top", "bottom", "right"] as const

export const PreviewCardSides = Html.component({
  name: "PreviewCardSides",
  model: Schema.Struct({ open: Schema.NullOr(PreviewCardSide) }),
  message: PreviewCardSidesMessage
}).make({
  init: () => ({ open: null }),
  update: {
    RequestedOpenPreviewCard: ($, { side }) => $.evolve({ open: side }),
    RequestedClosePreviewCard: ($, { side }) => $.model.open === side ? $.evolve({ open: null }) : $.model
  },
  view: (h, model) =>
    h.div.class("flex flex-wrap items-center justify-center gap-2.5").children(
      ...sides.map((side) =>
        PreviewCard(h, {
          key: side,
          props: { open: model.open === side, side, sideOffset: 10 },
          onEmit: {
            RequestedOpen: () => PreviewCardSidesMessage.RequestedOpenPreviewCard({ side }),
            RequestedClose: () => PreviewCardSidesMessage.RequestedClosePreviewCard({ side }),
            Settled: () => undefined
          },
          view: (previewCard) =>
            h.span(
              PreviewCardLink(h, previewCard, { href: `#${side}`, delay: 200, closeDelay: 100 }).children(side),
              previewCard.portal(h.div)?.children(
                PreviewCardPositioner(h, previewCard).children(
                  PreviewCardPopup(h, previewCard, { size: "sm" }).children(
                    PreviewCardArrow(h, previewCard),
                    h.strong(`side: "${side}"`),
                    // previewCard.side is where the card ended up, after it flipped to fit.
                    h.p(previewCard.side === side ? "Placed where it was asked to be." : `Flipped to the ${previewCard.side} to fit.`)
                  )
                )
              )
            )
        })
      )
    )
})
