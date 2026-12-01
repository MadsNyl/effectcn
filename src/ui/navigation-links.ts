import type { Component } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import type { NavigationLinks } from "@effect/ui-kit"
import { cn } from "#lib/cn"

/** What a `NavigationLinks`' `view` closure receives. */
export type NavigationLinksParts = Component.Headless.Parts<typeof NavigationLinks>

interface ClassOption {
  readonly class?: string | undefined
}

export type NavigationLinksVariant = "default" | "segmented"

/**
 * The `<nav>` landmark. `orientation` lays the links out in a row or a column
 * (pass the same one to the kit's props, for the arrow keys), and `variant`
 * `"segmented"` puts them on a muted track.
 */
export const NavigationLinksRoot = <Msg>(
  h: Html.H<Msg>,
  navigationLinks: NavigationLinksParts,
  options: ClassOption & {
    readonly label: string
    readonly orientation?: "horizontal" | "vertical" | undefined
    readonly variant?: NavigationLinksVariant | undefined
  }
) =>
  navigationLinks.root(
    h.nav.class(cn("group/navigation-links text-[13px]", options.class)).attrs({
      "aria-label": options.label,
      "data-orientation": options.orientation ?? "horizontal",
      "data-variant": options.variant ?? "default"
    })
  )

/** The `<ul>` of the links. */
export const NavigationLinksList = <Msg>(
  h: Html.H<Msg>,
  navigationLinks: NavigationLinksParts,
  options: ClassOption = {}
) =>
  navigationLinks.list(
    h.ul.class(cn(
      "m-0 flex list-none items-center gap-1 p-0",
      "group-data-[orientation=vertical]/navigation-links:flex-col group-data-[orientation=vertical]/navigation-links:items-stretch",
      "group-data-[orientation=vertical]/navigation-links:gap-0.5",
      "group-data-[variant=segmented]/navigation-links:rounded-lg group-data-[variant=segmented]/navigation-links:bg-muted",
      "group-data-[variant=segmented]/navigation-links:p-1",
      options.class
    ))
  )

/** The `<li>` around one link. */
export const NavigationLinksItem = <Msg>(
  h: Html.H<Msg>,
  navigationLinks: NavigationLinksParts,
  options: ClassOption & { readonly key: string }
) => navigationLinks.item(h.li.key(options.key).class(cn(options.class)))

/**
 * One link. `active` marks the page being shown with a filled background, and
 * `disabled` sets `aria-disabled`, which the arrow keys skip. Chain the click
 * handler and the children on the result.
 */
export const NavigationLinksLink = <Msg>(
  h: Html.H<Msg>,
  navigationLinks: NavigationLinksParts,
  options: ClassOption & {
    readonly href: string
    readonly active?: boolean | undefined
    readonly disabled?: boolean | undefined
  }
) =>
  navigationLinks.link({
    element: h.a
      .class(cn(
        "flex h-8 items-center gap-2 rounded-md px-3 font-medium whitespace-nowrap text-muted-foreground no-underline",
        "transition-colors duration-150 hover:bg-accent hover:text-accent-foreground",
        "data-[active]:bg-accent data-[active]:text-accent-foreground",
        "aria-disabled:pointer-events-none aria-disabled:opacity-50",
        "group-data-[variant=segmented]/navigation-links:h-7 group-data-[variant=segmented]/navigation-links:rounded-sm",
        "group-data-[variant=segmented]/navigation-links:hover:bg-transparent",
        "group-data-[variant=segmented]/navigation-links:hover:text-foreground",
        "group-data-[variant=segmented]/navigation-links:data-[active]:bg-background",
        "group-data-[variant=segmented]/navigation-links:data-[active]:text-foreground",
        "group-data-[variant=segmented]/navigation-links:data-[active]:shadow-sm",
        "[&_svg]:size-[15px] [&_svg]:shrink-0",
        options.class
      ))
      .attrs({ href: options.href, "aria-disabled": options.disabled === true ? "true" : undefined }),
    active: options.active
  })

/** A heading between the links of a vertical list. It is an `<li>` the arrow keys pass over. */
export const NavigationLinksTitle = <Msg>(h: Html.H<Msg>, options: ClassOption & { readonly key: string }) =>
  h.li.key(options.key).attr("role", "presentation").class(cn(
    "px-3 pt-4 pb-1 text-xs font-medium text-muted-foreground first:pt-1",
    options.class
  ))

/** A count at the end of a link. */
export const NavigationLinksBadge = <Msg>(h: Html.H<Msg>, options: ClassOption = {}) =>
  h.span.class(cn(
    "ml-auto rounded-full bg-brand-wash px-1.5 text-[11px] leading-[18px] font-medium text-foreground tabular-nums",
    options.class
  ))
