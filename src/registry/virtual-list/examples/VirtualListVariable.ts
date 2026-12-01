import { Html } from "@effect/ui/html"
import { VirtualList } from "@effect/ui-kit"
import { Schema } from "effect"
import { VirtualListItem, VirtualListItems, VirtualListViewport } from "#ui/virtual-list"

const sentences = [
  "Shipped the new onboarding flow.",
  "The nightly build failed on the integration tests, and the cause looks like a flaky network mock rather than the change itself.",
  "Renamed the billing module.",
  "Reviewed the proposal for the search index. It needs a migration plan, a rollback plan and numbers from a production-sized dataset before we can say yes, so I asked for all three.",
  "Fixed a typo.",
  "Paired on the calendar bug: the week started on Sunday for everyone, whatever their locale said."
]

const authors = ["Ada", "Grace", "Linus", "Margaret", "Alan"]

const notes = Array.from({ length: 2000 }, (_, index) => ({
  id: `note-${index}`,
  author: authors[index % authors.length]!,
  text: sentences[(index * 7) % sentences.length]!
}))

export const VirtualListVariable = Html.component({
  name: "VirtualListVariable",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    // `itemSize` is only the estimate: each row is measured once it renders.
    VirtualList(h, {
      props: { keys: notes.map((note) => note.id), itemSize: 72, initialCount: 8 },
      view: (virtualList) =>
        VirtualListViewport(h, virtualList, { class: "w-full max-w-md" }).children(
          VirtualListItems(h, virtualList).children(
            virtualList.items.map((index) => {
              const note = notes[index]!
              return VirtualListItem(h, virtualList, {
                index,
                key: note.id,
                class: "flex-col items-start gap-1 py-2.5"
              }).children(
                h.div.class("text-xs font-medium text-muted-foreground").children(`${note.author} · #${index + 1}`),
                h.p.class("leading-relaxed").children(note.text)
              )
            })
          )
        )
    })
})
