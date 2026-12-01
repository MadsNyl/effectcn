import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Combobox } from "@effect/ui-kit"
import { Schema } from "effect"
import {
  ComboboxClear,
  ComboboxEmpty,
  ComboboxGroup,
  ComboboxGroupLabel,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxList,
  ComboboxPopup,
  ComboboxPositioner,
  ComboboxTrigger
} from "#ui/combobox"

const groupNames: Record<string, string> = {
  fruit: "Fruit",
  vegetables: "Vegetables",
  herbs: "Herbs"
}

const produce = [
  { value: "apple", label: "Apple", group: "fruit" },
  { value: "apricot", label: "Apricot", group: "fruit" },
  { value: "blueberry", label: "Blueberry", group: "fruit" },
  { value: "pear", label: "Pear", group: "fruit" },
  { value: "asparagus", label: "Asparagus", group: "vegetables" },
  { value: "beetroot", label: "Beetroot", group: "vegetables" },
  { value: "carrot", label: "Carrot", group: "vegetables" },
  { value: "parsnip", label: "Parsnip", group: "vegetables" },
  { value: "basil", label: "Basil", group: "herbs" },
  { value: "coriander", label: "Coriander", group: "herbs" },
  { value: "parsley", label: "Parsley", group: "herbs" }
]

const ComboboxGroupsMessage = UiSchema.TaggedEnum({
  RequestedOpenProduce: {},
  RequestedCloseProduce: {},
  PickedProduce: { produce: Schema.NullOr(Schema.String) },
  RequestedInputValueProduce: { text: Schema.String }
})

export const ComboboxGroups = Html.component({
  name: "ComboboxGroups",
  model: Schema.Struct({
    open: Schema.Boolean,
    produce: Schema.NullOr(Schema.String),
    text: Schema.String
  }),
  message: ComboboxGroupsMessage
}).make({
  init: () => ({ open: false, produce: null, text: "" }),
  update: {
    RequestedOpenProduce: ($) => $.evolve({ open: true }),
    RequestedCloseProduce: ($) => $.evolve({ open: false }),
    PickedProduce: ($, { produce }) => $.evolve({ produce }),
    RequestedInputValueProduce: ($, { text }) => $.evolve({ text })
  },
  view: (h, model) =>
    Combobox(h, {
      props: {
        open: model.open,
        value: model.produce,
        inputValue: model.text,
        items: produce,
        autoHighlight: true,
        sideOffset: 6
      },
      onEmit: {
        RequestedOpen: () => ComboboxGroupsMessage.RequestedOpenProduce(),
        RequestedClose: () => ComboboxGroupsMessage.RequestedCloseProduce(),
        Picked: ({ value }) => ComboboxGroupsMessage.PickedProduce({ produce: typeof value === "string" ? value : null }),
        RequestedInputValue: ({ inputValue }) => ComboboxGroupsMessage.RequestedInputValueProduce({ text: inputValue }),
        Highlighted: () => undefined,
        Settled: () => undefined
      },
      view: (combobox) =>
        h.div.children(
          ComboboxInputGroup(h, combobox).children(
            ComboboxInput(h, combobox).attrs({ placeholder: "Search produce", "aria-label": "Produce" }),
            ComboboxClear(h, combobox),
            ComboboxTrigger(h, combobox)
          ),
          ComboboxPositioner(h, combobox).children(
            ComboboxPopup(h, combobox).children(
              ComboboxEmpty(h, combobox).children("Nothing in season matches."),
              ComboboxList(h, combobox).children(
                // `groups` is the filtered list split by each item's `group`; empty groups are dropped.
                combobox.groups.map(({ items, key = "" }) =>
                  ComboboxGroup(h, combobox, { group: key }).children(
                    ComboboxGroupLabel(h, combobox, { group: key }).children(groupNames[key] ?? key),
                    items.map(({ label, value }) =>
                      ComboboxItem(h, combobox, { value }).children(
                        label,
                        ComboboxItemIndicator(h, combobox, { value })
                      )
                    )
                  )
                )
              )
            )
          )
        )
    })
})
