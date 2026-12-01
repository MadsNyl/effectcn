import type { Component, View } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import type { Slider } from "@effect/ui-kit"
import { cn } from "#lib/cn"

/** What the kit's `Slider` hands its `view` closure. */
export type SliderParts = Component.Headless.Parts<typeof Slider>

interface ClassOption {
  readonly class?: string | undefined
}

/** The root: a column for a header and the control, or a row when vertical. */
export const SliderRoot = <Msg>(h: Html.H<Msg>, slider: SliderParts, options: ClassOption = {}) =>
  slider.root(
    h.div.class(cn(
      "flex w-full min-w-40 flex-col gap-2",
      "data-[orientation=vertical]:h-45 data-[orientation=vertical]:w-auto data-[orientation=vertical]:min-w-0 data-[orientation=vertical]:flex-row",
      options.class
    ))
  )

/** A row above the control for `SliderLabel` and `SliderValue`. */
export const SliderHeader = <Msg>(h: Html.H<Msg>, slider: SliderParts, options: ClassOption = {}) =>
  h.div
    .class(cn("flex items-baseline justify-between gap-3 data-[disabled]:opacity-50", options.class))
    .attr("data-disabled", slider.disabled ? "" : undefined)

/** A `<label>`. Point its `for` at the id of the thumb's input. */
export const SliderLabel = <Msg>(h: Html.H<Msg>, options: ClassOption = {}) =>
  h.label.class(cn("text-[13px] font-medium", options.class))

/** The `<output>` that shows the value. */
export const SliderValue = <Msg>(h: Html.H<Msg>, slider: SliderParts, options: ClassOption = {}) =>
  slider.value(h.output.class(cn("text-xs text-muted-foreground tabular-nums", options.class)))

/** The area that takes presses, taller than the track it holds. */
export const SliderControl = <Msg>(h: Html.H<Msg>, slider: SliderParts, options: ClassOption = {}) =>
  slider.control(
    h.div.class(cn(
      "relative flex h-5 w-full cursor-pointer touch-none items-center px-2 select-none",
      "data-[orientation=vertical]:h-full data-[orientation=vertical]:w-5 data-[orientation=vertical]:flex-col data-[orientation=vertical]:px-0 data-[orientation=vertical]:py-2",
      "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50",
      options.class
    ))
  )

export const SliderTrack = <Msg>(h: Html.H<Msg>, slider: SliderParts, options: ClassOption = {}) =>
  slider.track(
    h.div.class(cn(
      "relative h-1 flex-1 rounded-full bg-foreground/12",
      "data-[orientation=vertical]:h-auto data-[orientation=vertical]:w-1",
      options.class
    ))
  )

/** The filled range, placed with the kit's `--slider-indicator-*` variables. */
export const SliderIndicator = <Msg>(h: Html.H<Msg>, slider: SliderParts, options: ClassOption = {}) =>
  slider.indicator(
    h.div.class(cn(
      "absolute inset-y-0 left-[var(--slider-indicator-start)] w-[var(--slider-indicator-size)] rounded-[inherit] bg-brand",
      "data-[orientation=vertical]:inset-x-0 data-[orientation=vertical]:top-auto data-[orientation=vertical]:bottom-[var(--slider-indicator-start)]",
      "data-[orientation=vertical]:h-[var(--slider-indicator-size)] data-[orientation=vertical]:w-auto",
      options.class
    ))
  )

/**
 * A thumb. `input` is the `<input>` that takes focus, the keys and the form
 * value: give it a `name` and an `aria-label`, or pass `field.control(h.input)`.
 * `index` picks the value it shows, and is required for a range.
 */
export const SliderThumb = <Msg, I extends View.PartTarget<"input">>(
  h: Html.H<Msg>,
  slider: SliderParts,
  options: ClassOption & { readonly input: I; readonly index?: number | undefined }
) =>
  slider.thumb({
    element: h.div.class(cn(
      "absolute top-1/2 left-[var(--slider-thumb-position)] size-4 -translate-1/2 rounded-full border-[1.5px] border-brand bg-background shadow-sm",
      "transition-shadow duration-150 hover:ring-4 hover:ring-brand/15 data-[dragging]:ring-4 data-[dragging]:ring-brand/15",
      "has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-2 has-[:focus-visible]:outline-ring",
      "data-[orientation=vertical]:top-auto data-[orientation=vertical]:bottom-[var(--slider-thumb-position)] data-[orientation=vertical]:left-1/2 data-[orientation=vertical]:translate-y-1/2",
      "data-[disabled]:ring-0",
      options.class
    )),
    input: options.input,
    index: options.index
  })
