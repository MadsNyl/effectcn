import type { Component } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import type { InputElement, OTPField } from "@effect/ui-kit"
import { cn } from "#lib/cn"

/** What the kit's `OTPField` hands its `view` closure. */
export type OTPFieldParts = Component.Headless.Parts<typeof OTPField>

interface ClassOption {
  readonly class?: string | undefined
}

const sizes = {
  default: "h-10 w-9 text-base",
  lg: "h-12 w-11 text-lg"
} as const

export type OTPFieldSize = keyof typeof sizes

/**
 * The row of slots. Name it with `aria-label`, or with a `<label for>` that
 * points at the kit's `id` prop. In a `Field`, pass `element: field.group(h.div)`.
 */
export const OTPFieldRoot = <Msg>(
  h: Html.H<Msg>,
  otpField: OTPFieldParts,
  options: ClassOption & { readonly element?: ReturnType<Html.H<Msg>["div"]["attr"]> | undefined } = {}
) => otpField.root((options.element ?? h.div).class(cn("flex items-center gap-2", options.class)))

/** A few slots that belong together, with an `OTPFieldSeparator` between two groups. */
export const OTPFieldGroup = <Msg>(h: Html.H<Msg>, options: ClassOption = {}) =>
  h.div.class(cn("flex items-center gap-2", options.class))

/** One slot. `index` is its place in the code, from 0. In a `Field`, pass `element: field.member(h.input)`. */
export const OTPFieldInput = <Msg>(
  h: Html.H<Msg>,
  otpField: OTPFieldParts,
  options: ClassOption & {
    readonly index: number
    readonly size?: OTPFieldSize | undefined
    readonly element?: InputElement<Msg> | undefined
  }
) =>
  otpField.input({
    element: (options.element ?? h.input).class(cn(
      "rounded-md border border-input bg-background p-0 text-center font-medium text-foreground caret-brand tabular-nums shadow-sm outline-none",
      "transition-[border-color,box-shadow] duration-150 focus:border-ring focus:ring-3 focus:ring-ring/20",
      "aria-invalid:border-destructive aria-invalid:focus:ring-destructive/20",
      "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 data-[readonly]:bg-muted",
      sizes[options.size ?? "default"],
      options.class
    )),
    index: options.index
  })

/** A dash between two groups of slots. */
export const OTPFieldSeparator = <Msg>(h: Html.H<Msg>, options: ClassOption = {}) =>
  h.span.class(cn("h-0.5 w-3 rounded-full bg-input", options.class)).attr("aria-hidden", "true")
