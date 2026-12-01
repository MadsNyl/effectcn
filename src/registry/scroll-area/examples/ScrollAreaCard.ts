import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { ScrollArea } from "@effect/ui-kit"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { ScrollAreaContent, ScrollAreaRoot, ScrollAreaScrollbar, ScrollAreaViewport } from "#ui/scroll-area"

const ScrollAreaCardMessage = UiSchema.TaggedEnum({
  PressedMarkAllRead: {},
  ClickedNotification: { id: Schema.Number }
})

const notifications = [
  "Ada commented on Quarterly report",
  "Grace invited you to Compilers",
  "The build of main passed",
  "Alan mentioned you in Decidability",
  "Your export is ready to download",
  "Edsger approved Shortest paths",
  "Barbara requested a review",
  "The staging deploy finished",
  "Donald pushed 3 commits to tex",
  "Margaret assigned you Flight software",
  "The weekly digest is ready",
  "Linus closed Scheduler regression"
]

export const ScrollAreaCard = Html.component({
  name: "ScrollAreaCard",
  model: Schema.Struct({ read: Schema.Array(Schema.Number) }),
  message: ScrollAreaCardMessage
}).make({
  init: () => ({ read: [2, 5] }),
  update: {
    PressedMarkAllRead: ($) => $.evolve({ read: notifications.map((_, id) => id) }),
    ClickedNotification: ($, { id }) => $.evolve({ read: (read) => read.includes(id) ? read : [...read, id] })
  },
  view: (h, model) => {
    const unread = notifications.length - model.read.length
    return h.div.class("w-full max-w-xs overflow-hidden rounded-lg border bg-card shadow-sm").children(
      h.div.class("flex items-center justify-between gap-3 border-b px-4 py-3").children(
        h.div.children(
          h.h4.class("m-0 text-sm font-medium").children("Notifications"),
          h.p.class("m-0 text-xs text-muted-foreground tabular-nums").children(
            unread === 0 ? "All caught up" : `${unread} unread`
          )
        ),
        Button(h, {
          variant: "ghost",
          size: "sm",
          props: { disabled: unread === 0 },
          onPress: ScrollAreaCardMessage.PressedMarkAllRead()
        }).children("Mark all read")
      ),
      ScrollArea(h, {
        view: (scrollArea) =>
          ScrollAreaRoot(h, scrollArea, { class: "h-60 rounded-none border-0 bg-transparent" }).children(
            ScrollAreaViewport(h, scrollArea).children(
              ScrollAreaContent(h, scrollArea, { class: "grid p-1.5" }).children(
                notifications.map((text, id) =>
                  h.button
                    .class(
                      "flex items-center gap-2.5 rounded-sm px-2.5 py-2 text-left text-[13px] hover:bg-accent " +
                        (model.read.includes(id) ? "text-muted-foreground" : "font-medium text-foreground")
                    )
                    .on("click", ScrollAreaCardMessage.ClickedNotification({ id }))
                    .children(
                      h.span.class(
                        "size-1.5 shrink-0 rounded-full " + (model.read.includes(id) ? "bg-transparent" : "bg-brand")
                      ),
                      text
                    )
                )
              )
            ),
            ScrollAreaScrollbar(h, scrollArea)
          )
      }),
      h.div.class("border-t px-4 py-2.5 text-xs text-muted-foreground").children(
        `${notifications.length} notifications this week`
      )
    )
  }
})
