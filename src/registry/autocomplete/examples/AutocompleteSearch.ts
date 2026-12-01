import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Autocomplete } from "@effect/ui-kit"
import { Schema } from "effect"
import { Button } from "#ui/button"
import {
  AutocompleteClear,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteInputGroup,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
  AutocompletePositioner,
  AutocompleteSearchIcon
} from "#ui/autocomplete"

const products = [
  "Mechanical keyboard", "Mechanical pencil", "Monitor arm", "Monitor light bar", "Mouse pad", "Laptop stand",
  "Laptop sleeve", "USB-C hub", "USB-C cable", "Webcam", "Desk mat", "Desk lamp", "Noise-cancelling headphones"
].map((label) => ({ value: label, label }))

const AutocompleteSearchMessage = UiSchema.TaggedEnum({
  RequestedOpenSuggestions: {},
  RequestedCloseSuggestions: {},
  UpdatedQuery: { query: Schema.String },
  SubmittedSearch: { query: Schema.String }
})

export const AutocompleteSearch = Html.component({
  name: "AutocompleteSearch",
  model: Schema.Struct({ open: Schema.Boolean, query: Schema.String, searched: Schema.NullOr(Schema.String) }),
  message: AutocompleteSearchMessage
}).make({
  init: () => ({ open: false, query: "", searched: null }),
  update: {
    RequestedOpenSuggestions: ($) => $.evolve({ open: true }),
    RequestedCloseSuggestions: ($) => $.evolve({ open: false }),
    UpdatedQuery: ($, { query }) => $.evolve({ query }),
    SubmittedSearch: ($, { query }) => $.evolve({ searched: query, open: false })
  },
  view: (h, model) =>
    h.form
      .class("flex flex-col items-start gap-3.5")
      .attr("role", "search")
      .on("submit", ({ fields }) => AutocompleteSearchMessage.SubmittedSearch({ query: fields.q ?? "" }))
      .children(
        // The input is the form field. `submitOnItemClick` submits the form once a picked label is in it.
        Autocomplete(h, {
          props: {
            open: model.open,
            value: model.query,
            items: products,
            name: "q",
            limit: 6,
            submitOnItemClick: true,
            sideOffset: 6
          },
          onEmit: {
            RequestedOpen: () => AutocompleteSearchMessage.RequestedOpenSuggestions(),
            RequestedClose: () => AutocompleteSearchMessage.RequestedCloseSuggestions(),
            Updated: ({ value }) => AutocompleteSearchMessage.UpdatedQuery({ query: value }),
            Highlighted: () => undefined,
            Settled: () => undefined
          },
          view: (autocomplete) =>
            h.div.class("flex flex-wrap items-center gap-2.5").children(
              AutocompleteInputGroup(h, autocomplete).children(
                AutocompleteSearchIcon(h),
                AutocompleteInput(h, autocomplete).attrs({
                    type: "search",
                    placeholder: "Search products",
                    "aria-label": "Search products"
                  }),
                AutocompleteClear(h, autocomplete)
              ),
              Button(h, { props: { type: "submit" } }).children("Search"),
              AutocompletePositioner(h, autocomplete).children(
                AutocompletePopup(h, autocomplete).children(
                  AutocompleteEmpty(h, autocomplete).children(
                    `No suggestions. Press Enter to search for “${model.query}”.`
                  ),
                  AutocompleteList(h, autocomplete).children(
                    autocomplete.items.map(({ label, value }) =>
                      AutocompleteItem(h, autocomplete, { value }).children(label)
                    )
                  )
                )
              )
            )
        }),
        h.p.class("text-xs text-muted-foreground tabular-nums").children(
          model.searched === null ? "Nothing searched yet" : `Searched for “${model.searched}”`
        )
      )
})
