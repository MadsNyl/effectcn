import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Autocomplete } from "@effect/ui-kit"
import { Schema } from "effect"
import {
  AutocompleteClear,
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteInput,
  AutocompleteInputGroup,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePopup,
  AutocompletePositioner
} from "#ui/autocomplete"

const groupNames: Record<string, string> = {
  recent: "Recent searches",
  docs: "Documentation",
  api: "API reference"
}

const suggestions = [
  { value: "recent-1", label: "keep-alive children", group: "recent" },
  { value: "recent-2", label: "command modes", group: "recent" },
  { value: "docs-1", label: "Getting started", group: "docs" },
  { value: "docs-2", label: "Composing headless components", group: "docs" },
  { value: "docs-3", label: "Who owns the state", group: "docs" },
  { value: "docs-4", label: "Server rendering", group: "docs" },
  { value: "api-1", label: "Html.component", group: "api" },
  { value: "api-2", label: "Command.make", group: "api" },
  { value: "api-3", label: "Router.subscription", group: "api" },
  { value: "api-4", label: "UiSchema.TaggedEnum", group: "api" }
]

const AutocompleteGroupsMessage = UiSchema.TaggedEnum({
  RequestedOpenSuggestions: {},
  RequestedCloseSuggestions: {},
  UpdatedQuery: { query: Schema.String }
})

export const AutocompleteGroups = Html.component({
  name: "AutocompleteGroups",
  model: Schema.Struct({ open: Schema.Boolean, query: Schema.String }),
  message: AutocompleteGroupsMessage
}).make({
  init: () => ({ open: false, query: "" }),
  update: {
    RequestedOpenSuggestions: ($) => $.evolve({ open: true }),
    RequestedCloseSuggestions: ($) => $.evolve({ open: false }),
    UpdatedQuery: ($, { query }) => $.evolve({ query })
  },
  view: (h, model) =>
    Autocomplete(h, {
      props: { open: model.open, value: model.query, items: suggestions, openOnInputClick: true, sideOffset: 6 },
      onEmit: {
        RequestedOpen: () => AutocompleteGroupsMessage.RequestedOpenSuggestions(),
        RequestedClose: () => AutocompleteGroupsMessage.RequestedCloseSuggestions(),
        Updated: ({ value }) => AutocompleteGroupsMessage.UpdatedQuery({ query: value }),
        Highlighted: () => undefined,
        Settled: () => undefined
      },
      view: (autocomplete) =>
        h.div.children(
          AutocompleteInputGroup(h, autocomplete).children(
            AutocompleteInput(h, autocomplete).attrs({ placeholder: "Search the docs", "aria-label": "Search the docs" }),
            AutocompleteClear(h, autocomplete)
          ),
          AutocompletePositioner(h, autocomplete).children(
            AutocompletePopup(h, autocomplete).children(
              AutocompleteEmpty(h, autocomplete).children("No pages match."),
              AutocompleteList(h, autocomplete).children(
                autocomplete.groups.map(({ items, key = "" }) =>
                  AutocompleteGroup(h, autocomplete, { group: key }).children(
                      AutocompleteGroupLabel(h, autocomplete, { group: key }).children(groupNames[key] ?? key),
                      items.map(({ label, value }) =>
                        AutocompleteItem(h, autocomplete, { value }).children(label)
                      )
                    )
                )
              )
            )
          )
        )
    })
})
