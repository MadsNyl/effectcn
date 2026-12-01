import { Command, UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Combobox } from "@effect/ui-kit"
import { Effect, Schema } from "effect"
import {
  ComboboxClear,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxLabel,
  ComboboxList,
  ComboboxPopup,
  ComboboxPositioner,
  ComboboxSpinner,
  ComboboxStatus
} from "#ui/combobox"

const cities = [
  "Amsterdam", "Athens", "Barcelona", "Berlin", "Bergen", "Brussels", "Budapest", "Copenhagen", "Dublin",
  "Edinburgh", "Geneva", "Hamburg", "Helsinki", "Lisbon", "London", "Lyon", "Madrid", "Milan", "Munich",
  "Oslo", "Paris", "Porto", "Prague", "Reykjavik", "Rome", "Stockholm", "Tallinn", "Vienna", "Warsaw", "Zurich"
].map((label) => ({ value: label.toLowerCase(), label }))

const City = Schema.Struct({ value: Schema.String, label: Schema.String })

const ComboboxAsyncMessage = UiSchema.TaggedEnum({
  RequestedOpenCity: {},
  RequestedCloseCity: {},
  PickedCity: { city: Schema.NullOr(City) },
  RequestedInputValueCity: { text: Schema.String, typed: Schema.Boolean },
  CompletedSearchCities: { results: Schema.Array(City) }
})

// Stands in for a request to a server. `switch` drops the answer to an older query.
const SearchCities = Command.make(
  "SearchCities",
  { args: { query: Schema.String }, mode: "switch" },
  ({ query }) =>
    Effect.sleep("450 millis").pipe(
      Effect.as(
        ComboboxAsyncMessage.CompletedSearchCities({
          results: cities.filter((city) => city.label.toLowerCase().includes(query.toLowerCase())).slice(0, 8)
        })
      )
    )
)

export const ComboboxAsync = Html.component({
  name: "ComboboxAsync",
  model: Schema.Struct({
    open: Schema.Boolean,
    city: Schema.NullOr(City),
    text: Schema.String,
    results: Schema.Array(City),
    searching: Schema.Boolean
  }),
  message: ComboboxAsyncMessage
}).make({
  init: () => ({ open: false, city: null, text: "", results: [], searching: false }),
  update: {
    RequestedOpenCity: ($) => $.evolve({ open: true }),
    RequestedCloseCity: ($) => $.evolve({ open: false }),
    PickedCity: ($, { city }) => $.evolve({ city }),
    RequestedInputValueCity: ($, { text, typed }) =>
      !typed
        ? $.evolve({ text, results: (results) => $.model.city?.label === text ? [$.model.city] : results })
        : text.trim() === ""
        ? $.evolve({ text, results: [], searching: false })
        : $.evolve({ text, searching: true }).run(SearchCities.make({ query: text.trim() })),
    CompletedSearchCities: ($, { results }) => $.model.searching ? $.evolve({ results, searching: false }) : $.model
  },
  view: (h, model) => {
    // The selected city stays in `items` so its label is known after the results change.
    const items = model.city === null || model.results.some((item) => item.value === model.city?.value)
      ? model.results
      : [...model.results, model.city]
    return Combobox(h, {
      props: {
        open: model.open,
        value: model.city?.value ?? null,
        inputValue: model.text,
        items,
        filteredItems: model.results,
        filter: "none",
        sideOffset: 6
      },
      onEmit: {
        RequestedOpen: () => ComboboxAsyncMessage.RequestedOpenCity(),
        RequestedClose: () => ComboboxAsyncMessage.RequestedCloseCity(),
        Picked: ({ value }) =>
          ComboboxAsyncMessage.PickedCity({ city: items.find((item) => item.value === value) ?? null }),
        RequestedInputValue: ({ inputValue, reason }) =>
          ComboboxAsyncMessage.RequestedInputValueCity({ text: inputValue, typed: reason === "input-change" }),
        Highlighted: () => undefined,
        Settled: () => undefined
      },
      view: (combobox) =>
        h.div.class("flex flex-col").children(
          ComboboxLabel(h, combobox).children("Destination"),
          ComboboxInputGroup(h, combobox).children(
            ComboboxInput(h, combobox).attr("placeholder", "Type to search cities"),
            model.searching && ComboboxSpinner(h),
            ComboboxClear(h, combobox)
          ),
          ComboboxPositioner(h, combobox).children(
            ComboboxPopup(h, combobox).children(
              ComboboxStatus(h, combobox).children(
                model.searching
                  ? "Searching…"
                  : model.text.trim() === ""
                  ? "Start typing to search 30 cities."
                  : model.results.length === 0
                  ? `No city matches “${model.text.trim()}”.`
                  : undefined
              ),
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
  }
})
