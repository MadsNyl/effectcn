import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { ToggleGroup } from "@effect/ui-kit"
import { Schema } from "effect"
import { ToggleGroupItem, ToggleGroupRoot } from "#ui/toggle-group"

const ToggleGroupDisabledMessage = UiSchema.TaggedEnum({
  ToggledPlan: { value: Schema.Array(Schema.String) },
  ToggledRegion: { value: Schema.Array(Schema.String) }
})

const plans = [
  { value: "monthly", label: "Monthly" },
  { value: "yearly", label: "Yearly" },
  { value: "lifetime", label: "Lifetime", disabled: true }
]

const regions = ["EU", "US", "Asia"]

export const ToggleGroupDisabled = Html.component({
  name: "ToggleGroupDisabled",
  model: Schema.Struct({ plan: Schema.Array(Schema.String), region: Schema.Array(Schema.String) }),
  message: ToggleGroupDisabledMessage
}).make({
  init: () => ({ plan: ["monthly"], region: ["EU"] }),
  update: {
    ToggledPlan: ($, { value }) => $.evolve({ plan: value }),
    ToggledRegion: ($, { value }) => $.evolve({ region: value })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-4").children(
      // The arrow keys skip a disabled item.
      ToggleGroup(h, {
        key: "plan",
        props: { value: model.plan, items: plans.map(({ disabled, value }) => ({ value, disabled })) },
        onEmit: { Toggled: ({ value }) => ToggleGroupDisabledMessage.ToggledPlan({ value }) },
        view: (toggleGroup) =>
          ToggleGroupRoot(h, toggleGroup, { variant: "outline" }).attr("aria-label", "Billing")
            .children(
              plans.map(({ label, value }) =>
                ToggleGroupItem(h, toggleGroup, { value }).children(label)
              )
            )
      }),
      ToggleGroup(h, {
        key: "region",
        props: { value: model.region, items: regions.map((value) => ({ value })), disabled: true },
        onEmit: { Toggled: ({ value }) => ToggleGroupDisabledMessage.ToggledRegion({ value }) },
        view: (toggleGroup) =>
          ToggleGroupRoot(h, toggleGroup, { variant: "outline" }).attr("aria-label", "Region")
            .children(
              regions.map((value) =>
                ToggleGroupItem(h, toggleGroup, { value }).children(value)
              )
            )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(
        `Billing ${model.plan.join(", ") || "not picked"}. The region group is disabled.`
      )
    )
})
