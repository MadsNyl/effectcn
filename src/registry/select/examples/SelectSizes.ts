import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Select } from "@effect/ui-kit"
import { Schema } from "effect"
import { SelectIcon, SelectItem, SelectItemIndicator, SelectItemText, SelectPopup, SelectPositioner, SelectTrigger, SelectValue } from "#ui/select"

const sizes = [
  { size: "sm", name: "Small" },
  { size: "default", name: "Default" },
  { size: "lg", name: "Large" }
] as const

const intervals = [
  { value: "day", label: "Last 24 hours" },
  { value: "week", label: "Last 7 days" },
  { value: "month", label: "Last 30 days" },
  { value: "quarter", label: "Last 90 days" }
]

const SelectSizesMessage = UiSchema.TaggedEnum({
  RequestedOpenInterval: { size: Schema.String },
  RequestedCloseInterval: { size: Schema.String },
  PickedInterval: { size: Schema.String, interval: Schema.String }
})

export const SelectSizes = Html.component({
  name: "SelectSizes",
  model: Schema.Struct({
    open: Schema.NullOr(Schema.String),
    intervals: Schema.Record(Schema.String, Schema.String)
  }),
  message: SelectSizesMessage
}).make({
  init: () => ({ open: null, intervals: { sm: "day", default: "week", lg: "month" } }),
  update: {
    RequestedOpenInterval: ($, { size }) => $.evolve({ open: size }),
    RequestedCloseInterval: ($, { size }) => $.model.open === size ? $.evolve({ open: null }) : $.model,
    PickedInterval: ($, { interval, size }) =>
      $.evolve({ intervals: (current) => ({ ...current, [size]: interval }) })
  },
  view: (h, model) =>
    h.div.class("flex flex-wrap items-center gap-2.5").children(
      sizes.map(({ name, size }) =>
        Select(h, {
          key: size,
          props: { open: model.open === size, value: model.intervals[size] ?? null, items: intervals },
          onEmit: {
            RequestedOpen: () => SelectSizesMessage.RequestedOpenInterval({ size }),
            RequestedClose: () => SelectSizesMessage.RequestedCloseInterval({ size }),
            Picked: ({ value }) =>
              typeof value === "string" ? SelectSizesMessage.PickedInterval({ size, interval: value }) : undefined,
            Settled: () => undefined
          },
          view: (select) =>
            h.div.children(
              SelectTrigger(h, select, { size }).attr("aria-label", `${name} interval`).children(
                SelectValue(h, select),
                SelectIcon(h, select)
              ),
              SelectPositioner(h, select).children(
                SelectPopup(h, select, { size }).children(
                  intervals.map(({ label, value }) =>
                    SelectItem(h, select, { value }).children(
                      SelectItemText(h, select).children(label),
                      SelectItemIndicator(h, select, { value })
                    )
                  )
                )
              )
            )
        })
      )
    )
})
