import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { VirtualList, VirtualListAlign, VirtualListScrollTarget } from "@effect/ui-kit"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { VirtualListItem, VirtualListItems, VirtualListViewport } from "#ui/virtual-list"

const VirtualListScrollToMessage = UiSchema.TaggedEnum({
  UpdatedRow: { value: Schema.String },
  PickedAlign: { align: VirtualListAlign },
  SubmittedRow: {},
  PressedEnd: {}
})

const count = 5000

const aligns: ReadonlyArray<VirtualListAlign> = ["start", "center", "end", "nearest"]

export const VirtualListScrollTo = Html.component({
  name: "VirtualListScrollTo",
  model: Schema.Struct({
    row: Schema.String,
    align: VirtualListAlign,
    request: Schema.NullOr(Schema.Struct({ target: VirtualListScrollTarget, id: Schema.Number })),
    requests: Schema.Number
  }),
  message: VirtualListScrollToMessage
}).make({
  init: () => ({ row: "2500", align: "center", request: null, requests: 0 }),
  update: {
    UpdatedRow: ($, { value }) => $.evolve({ row: value }),
    PickedAlign: ($, { align }) => $.evolve({ align }),
    SubmittedRow: ($) => {
      const row = Math.min(count, Math.max(1, Math.round(Number($.model.row)) || 1))
      return $.evolve({
        row: String(row),
        request: { target: VirtualListScrollTarget.Index({ index: row - 1 }), id: $.model.requests },
        requests: (requests) => requests + 1
      })
    },
    PressedEnd: ($) =>
      $.evolve({
        request: { target: VirtualListScrollTarget.End(), id: $.model.requests },
        requests: (requests) => requests + 1
      })
  },
  view: (h, model) => {
    const target = model.request?.target
    const highlighted = target?._tag === "Index" ? target.index : -1
    return h.div.class("flex w-full max-w-sm flex-col gap-3").children(
      h.form.class("flex flex-wrap items-center gap-2").on("submit", VirtualListScrollToMessage.SubmittedRow()).children(
        h.input
          .class("h-7 w-20 rounded-sm border border-input bg-background px-2 text-[13px] tabular-nums")
          .attrs({ type: "number", min: "1", max: String(count), "aria-label": "Row number" })
          .value(model.row)
          .on("input", ({ value }) => VirtualListScrollToMessage.UpdatedRow({ value })),
        h.select
          .class("h-7 rounded-sm border border-input bg-background px-1.5 text-[13px]")
          .attr("aria-label", "Align")
          .value(model.align)
          .on("change", ({ value }) =>
            VirtualListScrollToMessage.PickedAlign({ align: aligns.find((align) => align === value) ?? "start" }))
          .children(aligns.map((align) => h.option.attr("value", align).children(align))),
        Button(h, { size: "sm", props: { type: "submit" } }).children("Go to row"),
        Button(h, { variant: "outline", size: "sm", onPress: VirtualListScrollToMessage.PressedEnd() }).children("End")
      ),
      VirtualList(h, {
        props: {
          count,
          itemSize: 36,
          measure: false,
          initialCount: 12,
          ...(model.request === null ? {} : { scrollTo: { ...model.request, align: model.align } })
        },
        view: (virtualList) =>
          VirtualListViewport(h, virtualList, { class: "h-72" }).children(
            VirtualListItems(h, virtualList).children(
              virtualList.items.map((index) =>
                VirtualListItem(h, virtualList, {
                  index,
                  key: String(index),
                  class: index === highlighted ? "bg-brand-wash font-medium" : ""
                }).children(
                  h.span.class("w-12 font-mono text-xs text-muted-foreground tabular-nums").children(String(index + 1)),
                  `Row ${index + 1}`
                )
              )
            )
          )
      })
    )
  }
})
