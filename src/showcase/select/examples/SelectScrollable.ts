import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Select } from "@effect/ui-kit"
import { Schema } from "effect"
import { SelectIcon, SelectItem, SelectItemIndicator, SelectItemText, SelectList, SelectPopup, SelectPositioner, SelectScrollDownArrow, SelectScrollUpArrow, SelectTrigger, SelectValue } from "#ui/select"

const countries = [
  "Argentina", "Australia", "Austria", "Belgium", "Brazil", "Canada", "Chile", "Colombia", "Czechia", "Denmark",
  "Egypt", "Estonia", "Finland", "France", "Germany", "Greece", "Hungary", "Iceland", "India", "Indonesia",
  "Ireland", "Italy", "Japan", "Kenya", "Latvia", "Lithuania", "Mexico", "Morocco", "Netherlands", "New Zealand",
  "Nigeria", "Norway", "Peru", "Poland", "Portugal", "Romania", "Singapore", "South Africa", "South Korea",
  "Spain", "Sweden", "Switzerland", "Thailand", "Turkey", "Ukraine", "United Kingdom", "United States", "Vietnam"
].map((label) => ({ value: label.toLowerCase().replaceAll(" ", "-"), label }))

const SelectScrollableMessage = UiSchema.TaggedEnum({
  RequestedOpenCountry: {},
  RequestedCloseCountry: {},
  PickedCountry: { country: Schema.String }
})

export const SelectScrollable = Html.component({
  name: "SelectScrollable",
  model: Schema.Struct({ open: Schema.Boolean, country: Schema.String }),
  message: SelectScrollableMessage
}).make({
  init: () => ({ open: false, country: "norway" }),
  update: {
    RequestedOpenCountry: ($) => $.evolve({ open: true }),
    RequestedCloseCountry: ($) => $.evolve({ open: false }),
    PickedCountry: ($, { country }) => $.evolve({ country })
  },
  view: (h, model) =>
    Select(h, {
      props: { open: model.open, value: model.country, items: countries },
      onEmit: {
        RequestedOpen: () => SelectScrollableMessage.RequestedOpenCountry(),
        RequestedClose: () => SelectScrollableMessage.RequestedCloseCountry(),
        Picked: ({ value }) =>
          typeof value === "string" ? SelectScrollableMessage.PickedCountry({ country: value }) : undefined,
        Settled: () => undefined
      },
      view: (select) =>
        h.div.children(
          SelectTrigger(h, select).attr("aria-label", "Country").children(
            SelectValue(h, select),
            SelectIcon(h, select)
          ),
          SelectPositioner(h, select).children(
            SelectPopup(h, select).children(
              // The arrows show while there is more to scroll, and scroll while the pointer is over them.
              SelectScrollUpArrow(h, select),
              SelectList(h, select).children(
                countries.map(({ label, value }) =>
                  SelectItem(h, select, { value }).children(
                    SelectItemText(h, select).children(label),
                    SelectItemIndicator(h, select, { value })
                  )
                )
              ),
              SelectScrollDownArrow(h, select)
            )
          )
        )
    })
})
