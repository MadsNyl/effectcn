import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Autocomplete } from "@effect/ui-kit"
import { Schema } from "effect"
import {
  AutocompleteEmpty,
  AutocompleteGroup,
  AutocompleteGroupLabel,
  AutocompleteInput,
  AutocompleteInputGroup,
  AutocompleteItem,
  AutocompleteList,
  AutocompletePanel,
  AutocompleteSearchIcon,
  AutocompleteSeparator,
  AutocompleteShortcut
} from "#ui/autocomplete"

const groupNames: Record<string, string> = {
  suggestions: "Suggestions",
  settings: "Settings"
}

const commands = [
  { value: "calendar", label: "Calendar", group: "suggestions", shortcut: "" },
  { value: "emoji", label: "Search emoji", group: "suggestions", shortcut: "" },
  { value: "calculator", label: "Calculator", group: "suggestions", shortcut: "" },
  { value: "profile", label: "Profile", group: "settings", shortcut: "⌘P" },
  { value: "billing", label: "Billing", group: "settings", shortcut: "⌘B" },
  { value: "preferences", label: "Preferences", group: "settings", shortcut: "⌘," }
]

const shortcuts = new Map(commands.map((command) => [command.value, command.shortcut]))

const AutocompleteCommandMessage = UiSchema.TaggedEnum({
  RequestedOpenCommands: {},
  RequestedCloseCommands: {},
  UpdatedQuery: { query: Schema.String },
  PickedCommand: { command: Schema.String }
})

export const AutocompleteCommand = Html.component({
  name: "AutocompleteCommand",
  model: Schema.Struct({ open: Schema.Boolean, query: Schema.String, ran: Schema.NullOr(Schema.String) }),
  message: AutocompleteCommandMessage
}).make({
  init: () => ({ open: false, query: "", ran: null }),
  update: {
    RequestedOpenCommands: ($) => $.evolve({ open: true }),
    RequestedCloseCommands: ($) => $.evolve({ open: false }),
    UpdatedQuery: ($, { query }) => $.evolve({ query }),
    PickedCommand: ($, { command }) => $.evolve({ ran: command, query: "" })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-3.5").children(
      // `inline` draws the list in place, always expanded, so no positioner or popup is needed.
      Autocomplete(h, {
        props: {
          open: model.open,
          value: model.query,
          items: commands.map(({ group, label, value }) => ({ value, label, group })),
          inline: true,
          autoHighlight: true,
          keepHighlight: true
        },
        onEmit: {
          RequestedOpen: () => AutocompleteCommandMessage.RequestedOpenCommands(),
          RequestedClose: () => AutocompleteCommandMessage.RequestedCloseCommands(),
          // A pick asks for the picked label as the text: run the command instead.
          Updated: ({ reason, value }) =>
            reason === "item-press"
              ? AutocompleteCommandMessage.PickedCommand({ command: value })
              : AutocompleteCommandMessage.UpdatedQuery({ query: value }),
          Highlighted: () => undefined,
          Settled: () => undefined
        },
        view: (autocomplete) =>
          AutocompletePanel(h).children(
            AutocompleteInputGroup(h, autocomplete, { variant: "command" }).children(
              AutocompleteSearchIcon(h),
              AutocompleteInput(h, autocomplete).attrs({
                  placeholder: "Type a command or search…",
                  "aria-label": "Command"
                })
            ),
            AutocompleteEmpty(h, autocomplete).children("No commands found."),
            AutocompleteList(h, autocomplete).children(
              autocomplete.groups.flatMap(({ items, key = "" }, index) => [
                index > 0 && AutocompleteSeparator(h, autocomplete, { key: `separator-${key}` }),
                AutocompleteGroup(h, autocomplete, { group: key }).children(
                    AutocompleteGroupLabel(h, autocomplete, { group: key }).children(groupNames[key] ?? key),
                    items.map(({ label, value }) =>
                      AutocompleteItem(h, autocomplete, { value }).children(
                        label,
                        AutocompleteShortcut(h).children(shortcuts.get(value))
                      )
                    )
                  )
              ])
            )
          )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(model.ran === null ? "Pick a command" : `Ran “${model.ran}”`)
    )
})
