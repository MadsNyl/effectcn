import type { Component } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import type { DatePicker } from "@effect/ui-kit"
import type { DateTime } from "effect"
import { cn } from "#lib/cn"
import { CalendarGrid, CalendarHeader, CalendarRoot } from "#ui/calendar"
import { DateFieldInput, type DateFieldSize } from "#ui/date-field"

/** What the kit's `DatePicker` passes to its `view` closure. */
export type DatePickerParts = Component.Headless.Parts<typeof DatePicker>

/**
 * The box around the input and its trigger. It isn't a kit part, so inside a
 * `Field` it can be the `focusWithin` wrapper: `field.focusWithin(DatePickerControl(h))`.
 */
export const DatePickerControl = <Msg>(h: Html.H<Msg>, options: { readonly class?: string | undefined } = {}) =>
  h.div.class(cn("relative inline-flex w-44 items-center", options.class))

/** The typed date, with room for the trigger. Inside a `Field`, pass `element: field.member(h.input)`. */
export const DatePickerInput = <Msg>(
  h: Html.H<Msg>,
  datePicker: DatePickerParts,
  options: {
    readonly size?: DateFieldSize | undefined
    readonly class?: string | undefined
    readonly element?: Html.H<Msg>["input"] | undefined
  } = {}
) => DateFieldInput(h, datePicker, { ...options, class: cn("w-full pe-9", options.class) })

/** The calendar button at the end of the input. */
export const DatePickerTrigger = <Msg>(
  h: Html.H<Msg>,
  datePicker: DatePickerParts,
  options: { readonly class?: string | undefined } = {}
) =>
  datePicker.trigger(
    h.button.class(
      cn(
        "absolute end-1 inline-grid size-6.5 place-items-center rounded-sm text-muted-foreground " +
          "transition-colors duration-150 hover:bg-accent hover:text-foreground " +
          "data-[popup-open]:bg-accent data-[popup-open]:text-foreground " +
          "data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50 data-[disabled]:hover:bg-transparent " +
          "[&_svg]:size-4",
        options.class
      )
    )
  ).children(
    h.el("svg")
      .attrs({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2", "aria-hidden": "true" })
      .children(
        h.el("path").attr(
          "d",
          "M8 2v4M16 2v4M3 10h18M5 4h14a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z"
        )
      )
  )

/**
 * The popup, already inside its positioner. Children go in the popup:
 * `DatePickerPopup(h, datePicker).children(DatePickerCalendar(h, datePicker))`.
 * Name it with `.attr("aria-label", ...)`.
 */
export const DatePickerPopup = <Msg>(
  h: Html.H<Msg>,
  datePicker: DatePickerParts,
  options: { readonly class?: string | undefined } = {}
) =>
  datePicker.popup(
    h.div.class(
      cn(
        "flex origin-[var(--transform-origin)] gap-3 rounded-lg border bg-popover p-3 shadow-float outline-none " +
          "transition-[opacity,scale] duration-150 starting:scale-95 starting:opacity-0",
        options.class
      )
    )
  ).forward((popup) => datePicker.positioner(h.div.class("z-50")).children(popup))

/** The calendar of the popup: header and grid, as `#ui/calendar` draws them. */
export const DatePickerCalendar = <Msg>(
  h: Html.H<Msg>,
  datePicker: DatePickerParts,
  options: {
    readonly unavailable?: ((date: DateTime.Utc) => boolean) | undefined
    readonly class?: string | undefined
  } = {}
) =>
  CalendarRoot(h, datePicker, { variant: "ghost", class: options.class }).children(
    CalendarHeader(h, datePicker),
    CalendarGrid(h, datePicker, { unavailable: options.unavailable })
  )
