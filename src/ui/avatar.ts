import type { Component } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import type { Avatar } from "@effect/ui-kit"
import { cn } from "#lib/cn"

type AvatarParts = Component.Headless.Parts<typeof Avatar>

const sizes = {
  xs: "size-6 text-[10px]",
  sm: "size-8 text-xs",
  md: "size-10 text-sm",
  lg: "size-12 text-base",
  xl: "size-16 text-xl"
} as const

const shapes = {
  circle: "rounded-full",
  rounded: "rounded-md",
  square: "rounded-none"
} as const

const variants = {
  default: "bg-muted text-muted-foreground",
  brand: "bg-brand-soft text-brand-soft-foreground [&>[data-slot=fallback]]:border-transparent"
} as const

const statuses = {
  online: "bg-success",
  away: "bg-warning",
  offline: "bg-muted-foreground"
} as const

export type AvatarSize = keyof typeof sizes
export type AvatarShape = keyof typeof shapes
export type AvatarVariant = keyof typeof variants
export type AvatarStatusValue = keyof typeof statuses

interface ClassOption {
  readonly class?: string | undefined
}

/** The classes of the avatar's root, for an element that should look like one, such as a "+3" counter. */
export const avatarVariants = (
  options: ClassOption & {
    readonly size?: AvatarSize | undefined
    readonly shape?: AvatarShape | undefined
    readonly variant?: AvatarVariant | undefined
  } = {}
): string =>
  cn(
    "relative inline-flex shrink-0 align-middle leading-none font-medium select-none",
    sizes[options.size ?? "md"],
    shapes[options.shape ?? "circle"],
    variants[options.variant ?? "default"],
    options.class
  )

const fallbackClass = "flex size-full items-center justify-center rounded-[inherit] border [&_svg]:size-[55%]"

/** The `<span>` that holds the image and the fallback. It doesn't clip, so a status dot can overhang it. */
export const AvatarRoot = <Msg>(
  h: Html.H<Msg>,
  avatar: AvatarParts,
  options: Parameters<typeof avatarVariants>[0] = {}
) => avatar.root(h.span.class(avatarVariants(options)))

/** The picture. `undefined` until it has loaded. */
export const AvatarImage = <Msg>(
  h: Html.H<Msg>,
  avatar: AvatarParts,
  options: ClassOption & { readonly alt: string }
) =>
  avatar.image(
    h.img.class(cn("block size-full rounded-[inherit] object-cover", options.class)).attr("alt", options.alt)
  )

/** The initials or icon shown while the picture isn't loaded. `undefined` otherwise, so chain with `?.children(...)`. */
export const AvatarFallback = <Msg>(h: Html.H<Msg>, avatar: AvatarParts, options: ClassOption = {}) =>
  avatar.fallback(h.span.class(cn(fallbackClass, options.class)).attr("data-slot", "fallback"))

/** A counter that sits in a group as one more avatar: `AvatarCount(h, { count: 3 })` draws "+3". */
export const AvatarCount = <Msg>(
  h: Html.H<Msg>,
  options: Parameters<typeof avatarVariants>[0] & { readonly count: number }
) =>
  h.span.class(avatarVariants(options)).children(
    h.span.class(fallbackClass).attrs({ "data-slot": "fallback", "aria-label": `${options.count} more` })
      .children(`+${options.count}`)
  )

/** A dot on the avatar's corner. Place it inside the root, after the image and the fallback. */
export const AvatarStatus = <Msg>(
  h: Html.H<Msg>,
  options: ClassOption & { readonly status: AvatarStatusValue }
) =>
  h.span
    .class(cn(
      "absolute right-0 bottom-0 size-[28%] min-h-2 min-w-2 rounded-full ring-2 ring-background",
      statuses[options.status],
      options.class
    ))
    .attrs({ role: "img", "aria-label": options.status })

/** A stack in which each avatar overlaps the one before it. */
export const AvatarGroup = <Msg>(h: Html.H<Msg>, options: ClassOption = {}) =>
  h.div.class(cn("flex items-center *:ring-2 *:ring-background [&>*+*]:-ml-2.5", options.class))
