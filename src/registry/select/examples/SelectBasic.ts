import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Select } from "@effect/ui-kit"
import { Schema } from "effect"
import { SelectIcon, SelectItem, SelectItemIndicator, SelectItemText, SelectPopup, SelectPositioner, SelectTrigger, SelectValue } from "#ui/select"

const fruits = [
  { value: "apple", label: "Apple" },
  { value: "banana", label: "Banana" },
  { value: "blueberry", label: "Blueberry" },
  { value: "grapes", label: "Grapes" },
  { value: "pineapple", label: "Pineapple" }
]

const SelectBasicMessage = UiSchema.TaggedEnum({
  RequestedOpenFruit: {},
  RequestedCloseFruit: {},
  PickedFruit: { fruit: Schema.NullOr(Schema.String) }
})

export const SelectBasic = Html.component({
  name: "SelectBasic",
  model: Schema.Struct({ open: Schema.Boolean, fruit: Schema.NullOr(Schema.String) }),
  message: SelectBasicMessage
}).make({
  init: () => ({ open: false, fruit: null }),
  update: {
    RequestedOpenFruit: ($) => $.evolve({ open: true }),
    RequestedCloseFruit: ($) => $.evolve({ open: false }),
    PickedFruit: ($, { fruit }) => $.evolve({ fruit })
  },
  view: (h, model) =>
    Select(h, {
      props: { open: model.open, value: model.fruit, items: fruits, placeholder: "Select a fruit" },
      onEmit: {
        RequestedOpen: () => SelectBasicMessage.RequestedOpenFruit(),
        RequestedClose: () => SelectBasicMessage.RequestedCloseFruit(),
        Picked: ({ value }) => SelectBasicMessage.PickedFruit({ fruit: typeof value === "string" ? value : null }),
        Settled: () => undefined
      },
      view: (select) =>
        h.div.children(
          SelectTrigger(h, select).attr("aria-label", "Fruit").children(
            SelectValue(h, select),
            SelectIcon(h, select)
          ),
          SelectPositioner(h, select).children(
            SelectPopup(h, select).children(
              fruits.map(({ label, value }) =>
                SelectItem(h, select, { value }).children(
                  SelectItemText(h, select).children(label),
                  SelectItemIndicator(h, select, { value })
                )
              )
            )
          )
        )
    })
})
