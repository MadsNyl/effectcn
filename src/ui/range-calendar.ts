import type { Component } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import type { RangeCalendar } from "@effect/ui-kit"
import type { DateTime } from "effect"
import { CalendarGrid, CalendarHeader, CalendarRoot } from "#ui/calendar"

/** What the kit's `RangeCalendar` passes to its `view` closure. */
export type RangeCalendarParts = Component.Headless.Parts<typeof RangeCalendar>

// The cell paints the band of the range, so it has no gaps between days and
// rounds off at each end of a week. The day keeps its own corners.
const cellClass = "p-0 text-center has-data-[in-range]:bg-brand-wash first:rounded-s-sm last:rounded-e-sm " +
  "has-data-[range-start]:rounded-s-sm has-data-[range-end]:rounded-e-sm"

const dayClass = "inline-grid size-8 place-items-center rounded-sm p-0 text-[13px] text-foreground tabular-nums " +
  "transition-colors duration-150 hover:bg-accent focus-visible:relative focus-visible:outline-offset-1 " +
  "not-data-[in-range]:data-[today]:bg-accent data-[today]:font-semibold " +
  "not-data-[in-range]:data-[outside-month]:text-muted-foreground not-data-[in-range]:data-[outside-month]:opacity-55 " +
  "data-[range-start]:bg-brand data-[range-start]:text-brand-foreground data-[range-start]:hover:bg-brand " +
  "data-[range-end]:bg-brand data-[range-end]:text-brand-foreground data-[range-end]:hover:bg-brand " +
  "data-[unavailable]:cursor-not-allowed data-[unavailable]:text-muted-foreground data-[unavailable]:line-through " +
  "data-[unavailable]:hover:bg-transparent " +
  "data-[disabled]:cursor-not-allowed data-[disabled]:text-muted-foreground data-[disabled]:opacity-35! " +
  "data-[disabled]:hover:bg-transparent"

/** The element around the header and the grid. `variant: "ghost"` drops the card. */
export const RangeCalendarRoot = <Msg>(
  h: Html.H<Msg>,
  rangeCalendar: RangeCalendarParts,
  options: { readonly variant?: "card" | "ghost" | undefined; readonly class?: string | undefined } = {}
) => CalendarRoot(h, rangeCalendar, options)

/** Previous, the month and year, next. */
export const RangeCalendarHeader = <Msg>(
  h: Html.H<Msg>,
  rangeCalendar: RangeCalendarParts,
  options: { readonly class?: string | undefined } = {}
) => CalendarHeader(h, rangeCalendar, options)

/**
 * The whole table. The ends of the range are filled with the brand colour and
 * the days between them washed, for the preview as for the committed range.
 */
export const RangeCalendarGrid = <Msg>(
  h: Html.H<Msg>,
  rangeCalendar: RangeCalendarParts,
  options: {
    readonly unavailable?: ((date: DateTime.Utc) => boolean) | undefined
    readonly class?: string | undefined
  } = {}
) => CalendarGrid(h, rangeCalendar, { ...options, cellClass, dayClass })
