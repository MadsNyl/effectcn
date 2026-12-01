import type { Component } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import type { Autocomplete } from "@effect/ui-kit"
import { cn } from "#lib/cn"

/** What the `view` closure of the kit's `Autocomplete` receives. */
export type AutocompleteParts = Component.Headless.Parts<typeof Autocomplete>

interface ClassOption {
  readonly class?: string | undefined
}

const icon = <Msg>(h: Html.H<Msg>, path: string) =>
  h.el("svg")
    .attrs({
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": "2",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true"
    })
    .children(h.el("path").attr("d", path))

const iconButton =
  "grid size-6 shrink-0 place-items-center rounded-sm text-muted-foreground transition-colors duration-150 " +
  "hover:bg-accent hover:text-foreground data-[disabled]:pointer-events-none [&_svg]:size-3.5"

const inputGroups = {
  default: "min-h-8.5 w-64 rounded-md border border-input bg-background pr-1 shadow-sm " +
    "transition-[border-color,box-shadow] duration-150 " +
    "focus-within:border-ring focus-within:ring-[3px] focus-within:ring-ring/15",
  command: "h-10 w-full border-b pr-2"
} as const

/** The text above the input. */
export const AutocompleteLabel = <Msg>(h: Html.H<Msg>, autocomplete: AutocompleteParts, options: ClassOption = {}) =>
  autocomplete.label(h.div.class(cn("mb-1.5 cursor-default text-[13px] leading-snug font-medium", options.class)))

/**
 * The box around the input and its buttons, which the popup is placed against.
 * `variant: "command"` is the borderless row at the top of an `AutocompletePanel`.
 */
export const AutocompleteInputGroup = <Msg>(
  h: Html.H<Msg>,
  autocomplete: AutocompleteParts,
  options: ClassOption & { readonly variant?: keyof typeof inputGroups | undefined } = {}
) =>
  autocomplete.inputGroup(
    h.div.class(cn(
      "flex items-center data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 data-[readonly]:bg-muted",
      inputGroups[options.variant ?? "default"],
      options.class
    ))
  )

/** A magnifier in front of the input. */
export const AutocompleteSearchIcon = <Msg>(h: Html.H<Msg>, options: ClassOption = {}) =>
  h.span.attrs({ "aria-hidden": "true", "data-slot": "autocomplete-search-icon" }).class(
    cn("ml-3 grid shrink-0 place-items-center text-muted-foreground [&_svg]:size-3.5", options.class)
  ).children(icon(h, "M21 21l-4.3-4.3M11 18a7 7 0 100-14 7 7 0 000 14z"))

/** The text input. Chain `.attr("placeholder", ...)` and an `aria-label` when there is no label. */
export const AutocompleteInput = <Msg>(h: Html.H<Msg>, autocomplete: AutocompleteParts, options: ClassOption = {}) =>
  autocomplete.input(
    h.input.class(cn(
      "h-8 min-w-0 flex-1 bg-transparent px-3 text-[13px] text-foreground outline-none",
      "placeholder:text-muted-foreground disabled:cursor-not-allowed [&::-webkit-search-cancel-button]:hidden",
      "[[data-slot=autocomplete-search-icon]+&]:pl-2",
      options.class
    ))
  )

/** The button that clears the text. `undefined` while the input is empty. */
export const AutocompleteClear = <Msg>(h: Html.H<Msg>, autocomplete: AutocompleteParts, options: ClassOption = {}) =>
  autocomplete.clear({ element: h.button.class(cn(iconButton, options.class)) })?.children(
    icon(h, "M18 6L6 18M6 6l12 12")
  )

/** A chevron button that shows every suggestion. Give it an `aria-label`. */
export const AutocompleteTrigger = <Msg>(h: Html.H<Msg>, autocomplete: AutocompleteParts, options: ClassOption = {}) =>
  autocomplete.trigger(h.button.class(cn(iconButton, options.class))).children(
    autocomplete.icon(h.span.class("grid place-items-center")).children(icon(h, "M6 9l6 6 6-6"))
  )

/** The element the kit places, in the top layer. Put `AutocompletePopup` inside. */
export const AutocompletePositioner = <Msg>(
  h: Html.H<Msg>,
  autocomplete: AutocompleteParts,
  options: ClassOption = {}
) => autocomplete.positioner(h.div.class(cn("outline-none", options.class)))

/** The box under the input: as wide as the input group, at most 20rem tall. */
export const AutocompletePopup = <Msg>(h: Html.H<Msg>, autocomplete: AutocompleteParts, options: ClassOption = {}) =>
  autocomplete.popup(
    h.div.class(cn(
      "box-border flex max-h-[min(var(--available-height),20rem)] w-[var(--anchor-width)] min-w-48 flex-col",
      "max-w-[var(--available-width)] overflow-hidden rounded-lg border bg-popover text-[13px] text-foreground",
      "shadow-float outline-none",
      "origin-[var(--transform-origin)] transition-[opacity,scale] duration-150",
      "data-[starting-style]:scale-95 data-[starting-style]:opacity-0",
      "data-[ending-style]:scale-95 data-[ending-style]:opacity-0",
      options.class
    ))
  )

/** The scrolling list of suggestions. */
export const AutocompleteList = <Msg>(h: Html.H<Msg>, autocomplete: AutocompleteParts, options: ClassOption = {}) =>
  autocomplete.list(
    h.div.class(
      cn("min-h-0 flex-1 scroll-py-1 overflow-y-auto p-1 text-[13px] outline-none data-[empty]:p-0", options.class)
    )
  )

/** One suggestion. Picking it puts its label in the input. */
export const AutocompleteItem = <Msg>(
  h: Html.H<Msg>,
  autocomplete: AutocompleteParts,
  options: ClassOption & { readonly value: string }
) =>
  autocomplete.item({
    element: h.div.class(cn(
      "flex min-h-7.5 cursor-default items-center justify-between gap-2 rounded-sm px-2 py-1 leading-snug",
      "select-none data-[highlighted]:bg-accent data-[highlighted]:text-accent-foreground",
      "data-[disabled]:text-muted-foreground data-[disabled]:opacity-60",
      options.class
    )),
    value: options.value
  })

/** A run of suggestions under an `AutocompleteGroupLabel`. `group` is the `group` of the items inside. */
export const AutocompleteGroup = <Msg>(
  h: Html.H<Msg>,
  autocomplete: AutocompleteParts,
  options: ClassOption & { readonly group: string }
) => autocomplete.group({ element: h.div.key(options.group).class(cn(options.class)), group: options.group })

export const AutocompleteGroupLabel = <Msg>(
  h: Html.H<Msg>,
  autocomplete: AutocompleteParts,
  options: ClassOption & { readonly group: string }
) =>
  autocomplete.groupLabel({
    element: h.div.class(cn("px-2 pt-1.5 pb-1 text-xs font-medium text-muted-foreground", options.class)),
    group: options.group
  })

export const AutocompleteSeparator = <Msg>(
  h: Html.H<Msg>,
  autocomplete: AutocompleteParts,
  options: ClassOption & { readonly key?: string | undefined } = {}
) => {
  const element = h.div.class(cn("-mx-1 my-1 h-px bg-border", options.class))
  return autocomplete.separator(options.key === undefined ? element : element.key(options.key))
}

/** The message shown while nothing matches. Its children are dropped while there are suggestions. */
export const AutocompleteEmpty = <Msg>(h: Html.H<Msg>, autocomplete: AutocompleteParts, options: ClassOption = {}) =>
  autocomplete.empty(
    h.div.class(cn("px-3 py-5 text-center text-[13px] text-muted-foreground empty:hidden", options.class))
  )

/** A live region above the list, for a message such as a result count. */
export const AutocompleteStatus = <Msg>(h: Html.H<Msg>, autocomplete: AutocompleteParts, options: ClassOption = {}) =>
  autocomplete.status(h.div.class(cn("px-3 py-2.5 text-[13px] text-muted-foreground empty:hidden", options.class)))

/** The card of an `inline` autocomplete: a command palette with the input on top and the list below. */
export const AutocompletePanel = <Msg>(h: Html.H<Msg>, options: ClassOption = {}) =>
  h.div.class(cn(
    "flex max-h-80 w-88 max-w-full flex-col overflow-hidden rounded-lg border bg-popover text-foreground shadow-sm",
    options.class
  ))

/** A keyboard shortcut at the end of an item. */
export const AutocompleteShortcut = <Msg>(h: Html.H<Msg>, options: ClassOption = {}) =>
  h.kbd.class(cn("font-sans text-xs tracking-widest text-muted-foreground", options.class))
