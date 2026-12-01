import { Component, Mount } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import { VirtualKeyboard } from "@effect/ui-kit"
import { cn } from "#lib/cn"

type Options<Msg> = {
  readonly class?: string | undefined
  /** A message for each band the keyboard leaves visible, `null` while none is up. Leave it out when only the CSS is needed. */
  readonly onBand?: ((band: VirtualKeyboard.Band | null) => Msg) | undefined
}

const track = <Msg>(options: Options<Msg>) =>
  VirtualKeyboard.TrackKeyboard().pipe(
    Mount.map((band) => (options.onBand === undefined ? Component.noop : options.onBand(band)))
  )

/**
 * A bar fixed to the bottom of the screen that rides up with the software
 * keyboard: a chat composer, a toolbar, a "Save" strip. The kit's mount
 * writes `--keyboard-inset` on it while a keyboard covers the bottom of the
 * layout viewport, and `bottom` reads it.
 */
export const KeyboardBar = <Msg>(h: Html.H<Msg>, options: Options<Msg> = {}) =>
  h.div
    .class(cn(
      "fixed inset-x-0 bottom-[var(--keyboard-inset,0px)] z-40 flex items-center gap-2 border-t bg-background px-3 py-2.5",
      "pb-[max(0.625rem,env(safe-area-inset-bottom))] shadow-float transition-[bottom] duration-150",
      options.class
    ))
    .onMount(track(options))

/**
 * A container that pads its bottom by the height the keyboard covers, so
 * its last content can scroll into view above the keyboard. Use it around
 * a page or a full-height panel.
 */
export const KeyboardInset = <Msg>(h: Html.H<Msg>, options: Options<Msg> = {}) =>
  h.div
    .class(cn("pb-[var(--keyboard-inset,0px)] transition-[padding] duration-150", options.class))
    .onMount(track(options))
