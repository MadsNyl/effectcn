import type { Component } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import type { Checkbox, CheckboxGroup } from "@effect/ui-kit"
import { cn } from "#lib/cn"

type CheckboxGroupParts = Component.Headless.Parts<typeof CheckboxGroup>
type CheckboxParts = Component.Headless.Parts<typeof Checkbox>

interface ClassOption {
  readonly class?: string | undefined
}

const orientations = {
  vertical: "grid gap-2.5",
  horizontal: "flex flex-wrap items-center gap-x-4 gap-y-2"
} as const

/**
 * The group. Its members are checkboxes from `#ui/checkbox`, each with a
 * `value` prop, drawn inside it.
 */
export const CheckboxGroupRoot = <Msg>(
  h: Html.H<Msg>,
  checkboxGroup: CheckboxGroupParts,
  options: ClassOption & { readonly orientation?: keyof typeof orientations | undefined } = {}
) =>
  checkboxGroup.root(
    h.div.class(cn("min-w-0", orientations[options.orientation ?? "vertical"], options.class))
  )

/** The group's name. Give it an `id` and point the root's `aria-labelledby` at it. */
export const CheckboxGroupLegend = <Msg>(h: Html.H<Msg>, options: ClassOption = {}) =>
  h.div.class(cn("text-[13px] leading-5 font-medium", options.class))

/** A label around one member and its text. It dims with a disabled member, and is bolder around the parent. */
export const CheckboxGroupItem = <Msg>(h: Html.H<Msg>, options: ClassOption = {}) =>
  h.label.class(cn(
    "inline-flex cursor-pointer items-center gap-2 text-[13px] leading-4 select-none " +
      "has-[[data-parent]]:font-medium " +
      "has-[[data-disabled]]:cursor-not-allowed has-[[data-disabled]]:text-muted-foreground",
    options.class
  ))

/** The members under a parent checkbox, indented. */
export const CheckboxGroupMembers = <Msg>(h: Html.H<Msg>, options: ClassOption = {}) =>
  h.div.class(cn("grid gap-2.5 pl-6", options.class))

/** A member drawn as a pill: the checkbox's root is the whole button, with its text inside. */
export const CheckboxGroupChip = <Msg>(h: Html.H<Msg>, checkbox: CheckboxParts, options: ClassOption = {}) =>
  checkbox.root(
    h.button.class(cn(
      "inline-flex h-7.5 min-w-10 items-center justify-center rounded-full border border-input bg-background px-2.5 " +
        "text-xs font-medium text-foreground transition-colors duration-150 hover:bg-accent " +
        "data-[checked]:border-brand data-[checked]:bg-brand data-[checked]:text-brand-foreground " +
        "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
      options.class
    ))
  )
