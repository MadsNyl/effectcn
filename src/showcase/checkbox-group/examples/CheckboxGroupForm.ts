import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Checkbox, CheckboxGroup } from "@effect/ui-kit"
import { Schema } from "effect"
import { CheckboxIndicator, CheckboxRoot } from "#ui/checkbox"
import { CheckboxGroupItem, CheckboxGroupLegend, CheckboxGroupRoot } from "#ui/checkbox-group"
import { Button } from "#ui/button"

const CheckboxGroupFormMessage = UiSchema.TaggedEnum({
  UpdatedToppings: { value: Schema.Array(Schema.String) },
  SubmittedForm: { toppings: Schema.Array(Schema.String) }
})

const toppings = [
  { value: "mushroom", label: "Mushroom" },
  { value: "olive", label: "Olive" },
  { value: "basil", label: "Basil" },
  { value: "chili", label: "Chili" }
]

export const CheckboxGroupForm = Html.component({
  name: "CheckboxGroupForm",
  model: Schema.Struct({
    toppings: Schema.Array(Schema.String),
    ordered: Schema.NullOr(Schema.Array(Schema.String))
  }),
  message: CheckboxGroupFormMessage
}).make({
  init: () => ({ toppings: ["mushroom", "basil"], ordered: null }),
  update: {
    UpdatedToppings: ($, { value }) => $.evolve({ toppings: value }),
    SubmittedForm: ($, { toppings }) => $.evolve({ ordered: toppings })
  },
  view: (h, model) =>
    h.form
      .class("flex flex-col items-start gap-3.5")
      // Every ticked member submits under the group's name, so read `entries`, not `fields`.
      .on("submit", ({ entries }) =>
        CheckboxGroupFormMessage.SubmittedForm({
          toppings: entries.filter(([name]) => name === "topping").map(([, value]) => value)
        }))
      .children(
        CheckboxGroup(h, {
          props: { value: model.toppings, name: "topping" },
          onEmit: { Updated: ({ value }) => CheckboxGroupFormMessage.UpdatedToppings({ value }) },
          view: (checkboxGroup) =>
            CheckboxGroupRoot(h, checkboxGroup).attr("aria-labelledby", "checkbox-group-toppings")
              .children(
                h.div.children(
                  CheckboxGroupLegend(h).attr("id", "checkbox-group-toppings").children(
                    "Toppings"
                  ),
                  h.p.class("text-[13px] text-muted-foreground").children("Pick as many as you like.")
                ),
                toppings.map(({ label, value }) =>
                  CheckboxGroupItem(h).children(
                    Checkbox(h, {
                      key: value,
                      props: { value },
                      view: (checkbox) =>
                        CheckboxRoot(h, checkbox).children(CheckboxIndicator(h, checkbox))
                    }),
                    label
                  )
                )
              )
        }),
        Button(h, { size: "sm", props: { type: "submit" } }).children("Order"),
        h.p.class("text-xs text-muted-foreground tabular-nums").children(
          model.ordered === null
            ? "Nothing ordered yet"
            : model.ordered.length === 0
            ? "Ordered a plain one"
            : `Ordered with ${model.ordered.join(", ")}`
        )
      )
})
