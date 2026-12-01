import type { Component } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import type { DirectionProvider } from "@effect/ui-kit"
import { cn } from "#lib/cn"

/** What the `view` closure of the kit's `DirectionProvider` receives: `{ direction }`. */
export type DirectionProviderParts = Component.Headless.Parts<typeof DirectionProvider>

/**
 * The element a direction applies to. The kit's provider tells the
 * components inside which way the arrow keys go, but writes no attribute:
 * this region sets `dir`, so the browser lays the text out the same way.
 *
 * `DirectionProvider(h, { props: { direction: "rtl" }, view: (directionProvider) => DirectionRegion(h, directionProvider).children(...) })`
 */
export const DirectionRegion = <Msg>(
  h: Html.H<Msg>,
  directionProvider: DirectionProviderParts,
  options: { readonly class?: string | undefined } = {}
) => h.div.class(cn("text-start", options.class)).attr("dir", directionProvider.direction)
