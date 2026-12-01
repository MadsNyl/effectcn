import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Checkbox, CheckboxGroup } from "@effect/ui-kit"
import { Schema } from "effect"
import { CheckboxGroupChip, CheckboxGroupLegend, CheckboxGroupRoot } from "#ui/checkbox-group"

const CheckboxGroupHorizontalMessage = UiSchema.TaggedEnum({
  UpdatedDays: { value: Schema.Array(Schema.String) }
})

const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"]

export const CheckboxGroupHorizontal = Html.component({
  name: "CheckboxGroupHorizontal",
  model: Schema.Struct({ days: Schema.Array(Schema.String) }),
  message: CheckboxGroupHorizontalMessage
}).make({
  init: () => ({ days: ["Mon", "Wed", "Fri"] }),
  update: {
    UpdatedDays: ($, { value }) => $.evolve({ days: value })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-start gap-3.5").children(
      CheckboxGroupLegend(h).attr("id", "checkbox-group-days").children("Repeat on"),
      CheckboxGroup(h, {
        props: { value: model.days },
        onEmit: { Updated: ({ value }) => CheckboxGroupHorizontalMessage.UpdatedDays({ value }) },
        view: (checkboxGroup) =>
          CheckboxGroupRoot(h, checkboxGroup, { orientation: "horizontal", class: "gap-1.5" })
            .attr("aria-labelledby", "checkbox-group-days")
            .children(
              // The root needs no indicator: the text inside the button names it.
              days.map((day) =>
                Checkbox(h, {
                  key: day,
                  props: { value: day },
                  view: (checkbox) => CheckboxGroupChip(h, checkbox).children(day)
                })
              )
            )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(
        model.days.length === 0
          ? "Never repeats"
          : `Repeats on ${days.filter((day) => model.days.includes(day)).join(", ")}`
      )
    )
})
