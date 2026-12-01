import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { PreviewCard } from "@effect/ui-kit"
import { Schema } from "effect"
import { PreviewCardLink, PreviewCardPopup, PreviewCardPositioner } from "#ui/preview-card"

const Speed = Schema.Literals(["instant", "default", "patient"])

const PreviewCardDelayMessage = UiSchema.TaggedEnum({
  RequestedOpenPreviewCard: { speed: Speed },
  RequestedClosePreviewCard: { speed: Speed }
})

const speeds = [
  { speed: "instant", label: "Instant", delay: 0, closeDelay: 0 },
  { speed: "default", label: "Default", delay: 600, closeDelay: 300 },
  { speed: "patient", label: "Patient", delay: 1000, closeDelay: 800 }
] as const

export const PreviewCardDelay = Html.component({
  name: "PreviewCardDelay",
  model: Schema.Struct({ open: Schema.Array(Speed) }),
  message: PreviewCardDelayMessage
}).make({
  init: () => ({ open: [] }),
  update: {
    RequestedOpenPreviewCard: ($, { speed }) =>
      $.evolve({ open: (open) => open.includes(speed) ? open : [...open, speed] }),
    RequestedClosePreviewCard: ($, { speed }) => $.evolve({ open: (open) => open.filter((other) => other !== speed) })
  },
  view: (h, model) =>
    h.div.class("flex flex-wrap items-center justify-center gap-2.5").children(
      ...speeds.map(({ closeDelay, delay, label, speed }) =>
        PreviewCard(h, {
          key: speed,
          props: { open: model.open.includes(speed), sideOffset: 8 },
          onEmit: {
            RequestedOpen: () => PreviewCardDelayMessage.RequestedOpenPreviewCard({ speed }),
            RequestedClose: () => PreviewCardDelayMessage.RequestedClosePreviewCard({ speed }),
            Settled: () => undefined
          },
          view: (previewCard) =>
            h.span(
              // The delays belong to the trigger, so two links to one card can differ.
              PreviewCardLink(h, previewCard, { href: `#${speed}`, delay, closeDelay }).children(label),
              previewCard.portal(h.div)?.children(
                PreviewCardPositioner(h, previewCard).children(
                  PreviewCardPopup(h, previewCard, { size: "sm" }).children(
                    h.strong(label),
                    h.p(`Opens after ${delay} ms and closes ${closeDelay} ms after the pointer leaves.`)
                  )
                )
              )
            )
        })
      )
    )
})
