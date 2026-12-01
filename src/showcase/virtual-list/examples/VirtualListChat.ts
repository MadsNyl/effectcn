import { Subscription, UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { VirtualList, VirtualListScrollTarget } from "@effect/ui-kit"
import { Schema, Stream } from "effect"
import { Button } from "#ui/button"
import { VirtualListItem, VirtualListItems, VirtualListViewport } from "#ui/virtual-list"

const ChatMessage = Schema.Struct({ id: Schema.String, mine: Schema.Boolean, text: Schema.String })

const VirtualListChatMessage = UiSchema.TaggedEnum({
  ArrivedReply: {},
  UpdatedDraft: { value: Schema.String },
  SubmittedDraft: {},
  PressedJumpToLatest: {},
  PressedToggleReplies: {}
})

const replies = [
  "Sounds good.",
  "Can you send me the link?",
  "I'm looking at the logs now. The spike at 14:02 lines up with the deploy, so I'd start there.",
  "Agreed.",
  "Let's take it to the standup tomorrow, there's more to it than fits in a chat.",
  "On it."
]

const history = Array.from({ length: 400 }, (_, index) => ({
  id: `message-${index}`,
  mine: index % 3 === 0,
  text: replies[(index * 5) % replies.length]!
}))

export const VirtualListChat = Html.component({
  name: "VirtualListChat",
  model: Schema.Struct({
    messages: Schema.Array(ChatMessage),
    draft: Schema.String,
    live: Schema.Boolean,
    jumps: Schema.Number
  }),
  message: VirtualListChatMessage
}).make({
  init: () => ({ messages: history, draft: "", live: true, jumps: 0 }),
  update: {
    ArrivedReply: ($) =>
      $.evolve({
        messages: (messages) => [
          ...messages,
          { id: `message-${messages.length}`, mine: false, text: replies[messages.length % replies.length]! }
        ]
      }),
    UpdatedDraft: ($, { value }) => $.evolve({ draft: value }),
    // Your own message always scrolls to the end, wherever you were reading.
    SubmittedDraft: ($) =>
      $.model.draft.trim() === ""
        ? $.model
        : $.evolve({
          messages: (messages) => [
            ...messages,
            { id: `message-${messages.length}`, mine: true, text: $.model.draft.trim() }
          ],
          draft: "",
          jumps: (jumps) => jumps + 1
        }),
    PressedJumpToLatest: ($) => $.evolve({ jumps: (jumps) => jumps + 1 }),
    PressedToggleReplies: ($) => $.evolve({ live: (live) => !live })
  },
  subscriptions: ({ model }) => [
    model.live &&
    Subscription.make(
      "replies",
      Stream.tick("3 seconds").pipe(Stream.drop(1), Stream.as(VirtualListChatMessage.ArrivedReply()))
    )
  ],
  view: (h, model) =>
    h.div.class("flex w-full max-w-md flex-col overflow-hidden rounded-lg border bg-card").children(
      VirtualList(h, {
        props: {
          keys: model.messages.map((message) => message.id),
          itemSize: 44,
          initialCount: 12,
          // Follows new messages only while the reader is at the end.
          followEnd: { threshold: 24 },
          contentAlignment: "end",
          // A new `id` repeats the request for the same target.
          scrollTo: { target: VirtualListScrollTarget.End(), id: model.jumps }
        },
        view: (virtualList) =>
          h.div.class("relative").children(
            VirtualListViewport(h, virtualList, { class: "h-72 rounded-none border-0 bg-transparent px-3" }).children(
              // The list keeps a role that is already set, so this one is a log.
              VirtualListItems(h, virtualList, { class: "my-3 gap-1.5" })
                .attrs({ role: "log", "aria-label": "Chat" })
                .children(
                  virtualList.items.map((index) => {
                    const message = model.messages[index]!
                    return VirtualListItem(h, virtualList, {
                      index,
                      key: message.id,
                      class: message.mine ? "min-h-0 justify-end border-0 px-0" : "min-h-0 border-0 px-0"
                    }).children(
                      h.span
                        .class(
                          message.mine
                            ? "max-w-[80%] rounded-lg bg-primary px-3 py-1.5 text-primary-foreground"
                            : "max-w-[80%] rounded-lg bg-muted px-3 py-1.5"
                        )
                        .children(message.text)
                    )
                  })
                )
            ),
            !virtualList.atEnd &&
              Button(h, {
                variant: "outline",
                size: "sm",
                class: "absolute bottom-2 left-1/2 -translate-x-1/2 rounded-full shadow-float",
                onPress: VirtualListChatMessage.PressedJumpToLatest()
              }).children("Jump to latest")
          )
      }),
      h.form
        .class("flex items-center gap-2 border-t p-2.5")
        .on("submit", VirtualListChatMessage.SubmittedDraft())
        .children(
          h.input
            .class("h-7 min-w-0 flex-1 rounded-sm border border-input bg-background px-2.5 text-[13px]")
            .attrs({ placeholder: "Write a message", "aria-label": "Message" })
            .value(model.draft)
            .on("input", ({ value }) => VirtualListChatMessage.UpdatedDraft({ value })),
          Button(h, { size: "sm", props: { type: "submit" } }).children("Send"),
          Button(h, { variant: "outline", size: "sm", onPress: VirtualListChatMessage.PressedToggleReplies() })
            .children(model.live ? "Pause replies" : "Resume replies")
        )
    )
})
