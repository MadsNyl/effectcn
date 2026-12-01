import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { ToggleGroup } from "@effect/ui-kit"
import { Schema } from "effect"
import { ToggleGroupItem, ToggleGroupRoot } from "#ui/toggle-group"

const ToggleGroupSizesMessage = UiSchema.TaggedEnum({
  ToggledRange: { size: Schema.String, value: Schema.Array(Schema.String) }
})

const sizes = ["sm", "default", "lg"] as const

const ranges = ["1D", "1W", "1M", "1Y"]

export const ToggleGroupSizes = Html.component({
  name: "ToggleGroupSizes",
  model: Schema.Struct({ ranges: Schema.Record(Schema.String, Schema.Array(Schema.String)) }),
  message: ToggleGroupSizesMessage
}).make({
  init: () => ({ ranges: { sm: ["1D"], default: ["1W"], lg: ["1M"] } }),
  update: {
    ToggledRange: ($, { size, value }) => $.evolve({ ranges: (current) => ({ ...current, [size]: value }) })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-4").children(
      // Three groups in one view, so each has a key.
      sizes.map((size) =>
        ToggleGroup(h, {
          key: size,
          props: { value: model.ranges[size] ?? [], items: ranges.map((value) => ({ value })) },
          onEmit: { Toggled: ({ value }) => ToggleGroupSizesMessage.ToggledRange({ size, value }) },
          view: (toggleGroup) =>
            ToggleGroupRoot(h, toggleGroup, { variant: "outline", size })
              .attr("aria-label", `Range, ${size}`)
              .children(
                ranges.map((value) =>
                  ToggleGroupItem(h, toggleGroup, { value }).children(value)
                )
              )
        })
      )
    )
})
