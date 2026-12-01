import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Autocomplete } from "@effect/ui-kit"
import { Schema } from "effect"
import {
  AutocompleteClear,
  AutocompleteEmpty,
  AutocompleteInput,
  AutocompleteInputGroup,
  AutocompleteItem,
  AutocompleteLabel,
  AutocompleteList,
  AutocompletePopup,
  AutocompletePositioner
} from "#ui/autocomplete"

const tags = [
  "accessibility", "animation", "components", "css", "design-systems", "effect", "forms", "headless",
  "performance", "schema", "server-rendering", "testing", "typescript"
].map((label) => ({ value: label, label }))

const AutocompleteBasicMessage = UiSchema.TaggedEnum({
  RequestedOpenTags: {},
  RequestedCloseTags: {},
  UpdatedTag: { tag: Schema.String }
})

export const AutocompleteBasic = Html.component({
  name: "AutocompleteBasic",
  model: Schema.Struct({ open: Schema.Boolean, tag: Schema.String }),
  message: AutocompleteBasicMessage
}).make({
  init: () => ({ open: false, tag: "" }),
  update: {
    RequestedOpenTags: ($) => $.evolve({ open: true }),
    RequestedCloseTags: ($) => $.evolve({ open: false }),
    UpdatedTag: ($, { tag }) => $.evolve({ tag })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-start gap-3.5").children(
      Autocomplete(h, {
        props: { open: model.open, value: model.tag, items: tags, openOnInputClick: true, sideOffset: 6 },
        onEmit: {
          RequestedOpen: () => AutocompleteBasicMessage.RequestedOpenTags(),
          RequestedClose: () => AutocompleteBasicMessage.RequestedCloseTags(),
          Updated: ({ value }) => AutocompleteBasicMessage.UpdatedTag({ tag: value }),
          Highlighted: () => undefined,
          Settled: () => undefined
        },
        view: (autocomplete) =>
          h.div.class("flex flex-col").children(
            AutocompleteLabel(h, autocomplete).children("Tag"),
            AutocompleteInputGroup(h, autocomplete).children(
              AutocompleteInput(h, autocomplete).attr("placeholder", "e.g. typescript"),
              AutocompleteClear(h, autocomplete)
            ),
            AutocompletePositioner(h, autocomplete).children(
              AutocompletePopup(h, autocomplete).children(
                AutocompleteEmpty(h, autocomplete).children("No suggestions. Keep your own tag."),
                AutocompleteList(h, autocomplete).children(
                  autocomplete.items.map(({ label, value }) =>
                    AutocompleteItem(h, autocomplete, { value }).children(label)
                  )
                )
              )
            )
          )
      }),
      // Unlike a combobox, nothing is selected: the text is the value, suggested or not.
      h.p.class("text-xs text-muted-foreground tabular-nums").children(model.tag === "" ? "No tag yet" : `Tag: ${model.tag}`)
    )
})
