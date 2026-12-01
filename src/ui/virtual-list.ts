import type { Component } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import type { VirtualList } from "@effect/ui-kit"
import { cn } from "#lib/cn"

/** What the `view` closure of the kit's `VirtualList` receives. */
export type VirtualListParts = Component.Headless.Parts<typeof VirtualList>

type ClassOption = { readonly class?: string | undefined }

type ItemOptions = ClassOption & {
  /** The item's index, from `virtualList.items`. */
  readonly index: number
  /** The item's own id, so its element follows it as the list scrolls. */
  readonly key: string
}

/**
 * The element that scrolls. It needs a bounded height: `h-80` unless `class`
 * says otherwise. Leave it out for a list that scrolls with the page.
 */
export const VirtualListViewport = <Msg>(
  h: Html.H<Msg>,
  virtualList: VirtualListParts,
  options: ClassOption = {}
) =>
  virtualList.viewport(
    h.div.class(cn("h-80 overflow-y-auto overscroll-contain rounded-md border bg-background text-[13px]", options.class))
  )

/**
 * The list. The kit writes its block padding inline to stand in for the rows
 * left out, so pad an element around it, and space the rows with `gap`, not
 * margins. Pass grid classes for a grid: the kit reads the columns itself.
 */
export const VirtualListItems = <Msg>(h: Html.H<Msg>, virtualList: VirtualListParts, options: ClassOption = {}) =>
  virtualList.list(h.div.class(cn("flex flex-col", options.class)))

/** One row. Draw one for each index in `virtualList.items`, in order. */
export const VirtualListItem = <Msg>(h: Html.H<Msg>, virtualList: VirtualListParts, options: ItemOptions) =>
  virtualList.item({
    element: h.div
      .key(options.key)
      .class(cn("flex min-h-9 shrink-0 items-center gap-3 border-b border-border/60 px-3", options.class)),
    index: options.index
  })

/** A table whose body is virtual. Put `VirtualListTableHeader` and `VirtualListTableBody` inside. */
export const VirtualListTable = <Msg>(h: Html.H<Msg>, virtualList: VirtualListParts, options: ClassOption = {}) =>
  virtualList.table(h.table.class(cn("w-full border-separate border-spacing-0 text-left", options.class)))

/** A header that stays at the top of the viewport. Its row is row 1 of the table. */
export const VirtualListTableHeader = <Msg>(h: Html.H<Msg>, options: ClassOption = {}) =>
  h.thead.class(cn("sticky top-0 z-10 bg-muted text-xs text-muted-foreground", options.class))

export const VirtualListTableHead = <Msg>(h: Html.H<Msg>, options: ClassOption = {}) =>
  h.th.class(cn("h-9 border-b px-3 font-medium whitespace-nowrap", options.class)).attr("scope", "col")

/** The `<tbody>`. The kit adds empty spacer rows to it instead of padding. */
export const VirtualListTableBody = <Msg>(h: Html.H<Msg>, virtualList: VirtualListParts) => virtualList.list(h.tbody)

export const VirtualListTableRow = <Msg>(h: Html.H<Msg>, virtualList: VirtualListParts, options: ItemOptions) =>
  virtualList.item({
    element: h.tr.key(options.key).class(cn("transition-colors duration-150 hover:bg-accent/60", options.class)),
    index: options.index
  })

export const VirtualListTableCell = <Msg>(h: Html.H<Msg>, options: ClassOption = {}) =>
  h.td.class(cn("h-9 border-b border-border/60 px-3 whitespace-nowrap", options.class))
