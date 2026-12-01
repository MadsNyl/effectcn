import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { PreviewCard } from "@effect/ui-kit"
import { Schema } from "effect"
import { buttonVariants } from "#ui/button"
import { PreviewCardLink, PreviewCardMeta, PreviewCardPopup, PreviewCardPositioner } from "#ui/preview-card"

const PreviewCardUserMessage = UiSchema.TaggedEnum({
  RequestedOpenPreviewCard: {},
  RequestedClosePreviewCard: {},
  ClickedFollow: {}
})

export const PreviewCardUser = Html.component({
  name: "PreviewCardUser",
  model: Schema.Struct({ open: Schema.Boolean, following: Schema.Boolean }),
  message: PreviewCardUserMessage
}).make({
  init: () => ({ open: false, following: false }),
  update: {
    RequestedOpenPreviewCard: ($) => $.evolve({ open: true }),
    RequestedClosePreviewCard: ($) => $.evolve({ open: false }),
    ClickedFollow: ($) => $.evolve({ following: (following) => !following })
  },
  view: (h, model) =>
    PreviewCard(h, {
      props: { open: model.open, sideOffset: 8, align: "start" },
      onEmit: {
        RequestedOpen: () => PreviewCardUserMessage.RequestedOpenPreviewCard(),
        RequestedClose: () => PreviewCardUserMessage.RequestedClosePreviewCard(),
        Settled: () => undefined
      },
      view: (previewCard) =>
        h.div(
          h.p.class("m-0 max-w-sm text-sm leading-relaxed text-muted-foreground").children(
            "Reviewed by ",
            PreviewCardLink(h, previewCard, { href: "https://github.com/effect-ts", delay: 300 }).children("@effect-ts"),
            " two days ago."
          ),
          previewCard.portal(h.div)?.children(
            PreviewCardPositioner(h, previewCard).children(
              PreviewCardPopup(h, previewCard).children(
                h.div.class("mb-1 flex items-start justify-between").children(
                  h.span
                    .class("grid size-11 place-items-center rounded-full bg-brand text-lg font-semibold text-brand-foreground")
                    .attr("aria-hidden", "true")
                    .children("E"),
                  // The pointer can move onto the card, so it can hold a control.
                  h.button.class(buttonVariants({ size: "sm", variant: model.following ? "outline" : "default" }))
                    .on("click", PreviewCardUserMessage.ClickedFollow())
                    .children(model.following ? "Following" : "Follow")
                ),
                h.strong.class("text-sm").children("Effect"),
                PreviewCardMeta(h).children("@effect-ts"),
                h.p("The missing standard library for TypeScript: typed errors, concurrency and resources."),
                PreviewCardMeta(h).children(
                  h.strong.class("text-foreground").children(model.following ? "12 401" : "12 400"),
                  " followers · joined March 2021"
                )
              )
            )
          )
        )
    })
})
