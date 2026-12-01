import { Mount } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import { Positioning } from "@effect/ui-kit"
import { cn } from "#lib/cn"

type ClassOption = { readonly class?: string | undefined }

/**
 * The element `Positioning.TrackPosition` places against its anchor: a
 * popover in the top layer, or an ordinary element when the args say
 * `topLayer: false`. It carries the mount while `open`, the inline style the
 * mount needs, and `data-side`, `data-align` and `data-anchor-hidden` from
 * the last `Placement`, which the caller keeps in its Model:
 *
 * `Positioner(h, { args, open: model.open, placement: model.placement, onPlacement: (placement) => Message.ChangedPlacement({ placement }) })`
 *
 * It hides itself while the anchor is scrolled or clipped out of view.
 */
export const Positioner = <Msg>(
  h: Html.H<Msg>,
  options: ClassOption & {
    /** From `Positioning.trackArgs(props, { side, anchorSelector })`. */
    readonly args: Positioning.TrackPositionArgs
    readonly open: boolean
    /** The last placement the mount reported, or `null` before the first. */
    readonly placement: Positioning.Placement | null
    readonly onPlacement: (placement: Positioning.Placement) => Msg
    /** `"auto"` lets the browser close it on Escape or a press outside: follow its `toggle`. */
    readonly popover?: "manual" | "auto" | undefined
  }
) => {
  const { args, open, placement } = options
  const element = h.div
    .class(cn("z-50 w-max max-w-[var(--available-width)] data-[anchor-hidden]:invisible", options.class))
    .attrs({
      style: Positioning.positionerStyle(args.positionMethod),
      hidden: args.topLayer === false && !open ? "" : undefined,
      "data-side": placement?.side ?? args.options.side,
      "data-align": placement?.align ?? args.options.align,
      "data-anchor-hidden": placement?.anchorHidden === true ? "" : undefined
    })
  const layered = args.topLayer === false ? element : element.popover(options.popover ?? "manual", open)
  // The positioner has to be laid out while the mount runs.
  return open ? layered.onMount(Positioning.TrackPosition(args).pipe(Mount.map(options.onPlacement))) : layered
}

const sizes = {
  default: "p-3.5",
  sm: "px-2.5 py-1.5 text-xs"
} as const

/** The surface inside a `Positioner`. It fades and grows from the anchor when it first shows. */
export const PositionerPopup = <Msg>(
  h: Html.H<Msg>,
  options: ClassOption & { readonly size?: keyof typeof sizes | undefined } = {}
) =>
  h.div.class(cn(
    "relative origin-[var(--transform-origin)] rounded-lg border bg-popover text-[13px] text-foreground shadow-float",
    "transition-[opacity,scale] duration-150 starting:scale-95 starting:opacity-0",
    sizes[options.size ?? "default"],
    options.class
  ))

const arrowSides: Record<Positioning.Side, string> = {
  top: "-bottom-[5px] border-t-0 border-l-0",
  bottom: "-top-[5px] border-r-0 border-b-0",
  left: "-right-[5px] border-b-0 border-l-0",
  right: "-left-[5px] border-t-0 border-r-0",
  "inline-start": "-end-[5px] border-b-0 border-s-0 rtl:-rotate-45",
  "inline-end": "-start-[5px] border-t-0 border-e-0 rtl:-rotate-45"
}

/**
 * An arrow inside a `PositionerPopup`, pointing at the anchor. Pass its `id`
 * to `trackArgs` as `arrowId`, so the mount measures it, and the side from
 * the placement. It fades when it can't point at the anchor's middle.
 */
export const PositionerArrow = <Msg>(
  h: Html.H<Msg>,
  options: ClassOption & {
    readonly id: string
    readonly side: Positioning.Side
    readonly uncentered?: boolean | undefined
  }
) =>
  h.span
    .id(options.id)
    .class(cn(
      "size-2.5 rotate-45 border bg-popover data-[uncentered]:opacity-0",
      arrowSides[options.side],
      options.class
    ))
    .attrs({
      style: Positioning.arrowStyle(options.side),
      "data-side": options.side,
      "data-uncentered": options.uncentered === true ? "" : undefined,
      "aria-hidden": "true"
    })
