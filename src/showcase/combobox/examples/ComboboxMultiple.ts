import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Combobox } from "@effect/ui-kit"
import { Schema } from "effect"
import {
  ComboboxChip,
  ComboboxChipRemove,
  ComboboxChips,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxLabel,
  ComboboxList,
  ComboboxPopup,
  ComboboxPositioner
} from "#ui/combobox"

const labels = [
  { value: "bug", label: "Bug" },
  { value: "feature", label: "Feature" },
  { value: "docs", label: "Documentation" },
  { value: "design", label: "Design" },
  { value: "performance", label: "Performance" },
  { value: "security", label: "Security" },
  { value: "good-first-issue", label: "Good first issue" }
]

const ComboboxMultipleMessage = UiSchema.TaggedEnum({
  RequestedOpenLabels: {},
  RequestedCloseLabels: {},
  PickedLabels: { labels: Schema.Array(Schema.String) },
  RequestedInputValueLabels: { text: Schema.String }
})

export const ComboboxMultiple = Html.component({
  name: "ComboboxMultiple",
  model: Schema.Struct({
    open: Schema.Boolean,
    labels: Schema.Array(Schema.String),
    text: Schema.String
  }),
  message: ComboboxMultipleMessage
}).make({
  init: () => ({ open: false, labels: ["bug", "design"], text: "" }),
  update: {
    RequestedOpenLabels: ($) => $.evolve({ open: true }),
    RequestedCloseLabels: ($) => $.evolve({ open: false }),
    PickedLabels: ($, { labels }) => $.evolve({ labels }),
    RequestedInputValueLabels: ($, { text }) => $.evolve({ text })
  },
  view: (h, model) =>
    Combobox(h, {
      props: {
        open: model.open,
        value: model.labels,
        inputValue: model.text,
        items: labels,
        multiple: true,
        autoHighlight: true,
        sideOffset: 6
      },
      onEmit: {
        RequestedOpen: () => ComboboxMultipleMessage.RequestedOpenLabels(),
        RequestedClose: () => ComboboxMultipleMessage.RequestedCloseLabels(),
        Picked: ({ value }) => ComboboxMultipleMessage.PickedLabels({ labels: Array.isArray(value) ? value : [] }),
        RequestedInputValue: ({ inputValue }) => ComboboxMultipleMessage.RequestedInputValueLabels({ text: inputValue }),
        Highlighted: () => undefined,
        Settled: () => undefined
      },
      view: (combobox) =>
        h.div.class("flex flex-col").children(
          ComboboxLabel(h, combobox).children("Labels"),
          ComboboxInputGroup(h, combobox).children(
            // Backspace in the empty input removes the last chip, and ArrowLeft moves onto the chips.
            ComboboxChips(h, combobox).children(
              combobox.selectedItems.map(({ label, value }) =>
                ComboboxChip(h, combobox, { value }).children(
                  label,
                  ComboboxChipRemove(h, combobox, { value, label: `Remove ${label}` })
                )
              ),
              ComboboxInput(h, combobox).attr("placeholder", model.labels.length === 0 ? "Add labels" : undefined)
            )
          ),
          ComboboxPositioner(h, combobox).children(
            ComboboxPopup(h, combobox).children(
              ComboboxEmpty(h, combobox).children("No labels found."),
              ComboboxList(h, combobox).children(
                combobox.items.map(({ label, value }) =>
                  ComboboxItem(h, combobox, { value }).children(
                    label,
                    ComboboxItemIndicator(h, combobox, { value })
                  )
                )
              )
            )
          )
        )
    })
})
