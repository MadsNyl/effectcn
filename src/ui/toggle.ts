import { Toggle as KitToggle, type ToggleElement, type ToggleProps } from "@effect/ui-kit"
import { cn } from "#lib/cn"

const base =
  "inline-flex h-8.5 min-w-8.5 shrink-0 items-center justify-center gap-1.5 rounded-md border border-transparent " +
  "bg-transparent px-2 text-[13px] leading-none font-medium whitespace-nowrap text-foreground select-none " +
  "transition-colors duration-150 hover:bg-muted hover:text-muted-foreground " +
  "data-[pressed]:bg-brand-soft data-[pressed]:text-brand-soft-foreground " +
  "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 [&_svg]:size-[15px] [&_svg]:shrink-0 " +
  "data-[pressed]:[&_svg[data-fill]]:fill-current"

const variants = {
  default: "",
  outline: "border-input shadow-sm data-[pressed]:border-brand-soft"
} as const

const sizes = {
  default: "",
  sm: "h-7 min-w-7 rounded-sm px-1.5 text-xs",
  lg: "h-10 min-w-10 px-3 text-sm"
} as const

export type ToggleVariant = keyof typeof variants
export type ToggleSize = keyof typeof sizes

/** The toggle's classes, for an element that should look like one: a kit part that sets `data-pressed`. */
export const toggleVariants = (
  options: {
    readonly variant?: ToggleVariant | undefined
    readonly size?: ToggleSize | undefined
    readonly class?: string | undefined
  } = {}
): string => cn(base, variants[options.variant ?? "default"], sizes[options.size ?? "default"], options.class)

/**
 * The kit's Toggle with a look. Pass the value as `props.pressed`, store what
 * `onToggle` reports, and chain the label:
 * `Toggle(h, { props: { pressed }, onToggle }).attr("aria-label", "Bold").children(icon)`.
 */
export const Toggle = <Msg, R = never>(
  h: { readonly button: ToggleElement<Msg> },
  options: {
    readonly variant?: ToggleVariant | undefined
    readonly size?: ToggleSize | undefined
    readonly class?: string | undefined
    readonly element?: ToggleElement<Msg, R> | undefined
    readonly props: ToggleProps
    readonly onToggle?: ((event: { readonly pressed: boolean }) => NoInfer<Msg> | undefined) | undefined
  }
): ToggleElement<Msg, R> =>
  KitToggle<Msg, R>(h, {
    element: options.element,
    props: options.props,
    onToggle: options.onToggle
  }).class(toggleVariants(options))
