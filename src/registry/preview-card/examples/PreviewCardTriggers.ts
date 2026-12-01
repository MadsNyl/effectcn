import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { PreviewCard } from "@effect/ui-kit"
import { Schema } from "effect"
import { PreviewCardLink, PreviewCardPopup, PreviewCardPositioner, PreviewCardViewport } from "#ui/preview-card"

const PreviewCardTriggersMessage = UiSchema.TaggedEnum({
  RequestedOpenPreviewCard: { triggerId: Schema.NullOr(Schema.String) },
  RequestedClosePreviewCard: {}
})

const issues = [
  { id: "issue-412", number: 412, title: "Popover flips to the wrong side in RTL", state: "Open", text: "With dir=rtl, inline-start resolves to the left edge. Opened by ada 3 days ago." },
  { id: "issue-398", number: 398, title: "Drawer snap points ignore rem units", state: "Closed", text: "Fixed by reading the root font size when a snap point ends in rem. Closed by grace last week." },
  { id: "issue-377", number: 377, title: "Tooltip stays open after Escape", state: "Closed", text: "Escape now closes a tooltip whatever holds it open. Closed by alan last month." }
] as const

const badgeClasses = {
  Open: "self-start rounded-full bg-brand px-2 py-0.5 text-[11px] font-medium text-brand-foreground",
  Closed: "self-start rounded-full border px-2 py-0.5 text-[11px] font-medium text-muted-foreground"
} as const

export const PreviewCardTriggers = Html.component({
  name: "PreviewCardTriggers",
  model: Schema.Struct({ open: Schema.Boolean, triggerId: Schema.NullOr(Schema.String) }),
  message: PreviewCardTriggersMessage
}).make({
  init: () => ({ open: false, triggerId: null }),
  update: {
    RequestedOpenPreviewCard: ($, { triggerId }) => $.evolve({ open: true, triggerId }),
    RequestedClosePreviewCard: ($) => $.evolve({ open: false })
  },
  view: (h, model) =>
    // One card for every link: it is placed against the trigger named by triggerId,
    // and moves at once when the pointer goes from one link to the next.
    PreviewCard(h, {
      props: { open: model.open, triggerId: model.triggerId, sideOffset: 8, align: "start" },
      onEmit: {
        RequestedOpen: ({ triggerId }) => PreviewCardTriggersMessage.RequestedOpenPreviewCard({ triggerId }),
        RequestedClose: () => PreviewCardTriggersMessage.RequestedClosePreviewCard(),
        Settled: () => undefined
      },
      view: (previewCard) => {
        const issue = issues.find(({ id }) => id === model.triggerId) ?? issues[0]
        return h.div(
          h.p.class("m-0 max-w-sm text-sm leading-relaxed text-muted-foreground").children(
            "This release fixes ",
            ...issues.flatMap(({ id, number }, index) => [
              index === 0 ? "" : index === issues.length - 1 ? " and " : ", ",
              PreviewCardLink(h, previewCard, { id, href: `#${number}`, delay: 250 }).children(`#${number}`)
            ]),
            "."
          ),
          previewCard.portal(h.div)?.children(
            PreviewCardPositioner(h, previewCard).children(
              PreviewCardPopup(h, previewCard).children(
                PreviewCardViewport(h, previewCard).children(
                  h.span.class(badgeClasses[issue.state]).children(issue.state),
                  h.strong(issue.title),
                  h.p(issue.text)
                )
              )
            )
          )
        )
      }
    })
})
