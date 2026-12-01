import { Html } from "@effect/ui/html"
import { ScrollArea } from "@effect/ui-kit"
import { Schema } from "effect"
import {
  ScrollAreaContent,
  ScrollAreaCorner,
  ScrollAreaRoot,
  ScrollAreaScrollbar,
  ScrollAreaViewport
} from "#ui/scroll-area"

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"]
const regions = [
  "Oslo", "Bergen", "Trondheim", "Stavanger", "Tromsø", "Bodø", "Ålesund", "Drammen",
  "Kristiansand", "Fredrikstad", "Sandnes", "Molde", "Hamar", "Narvik"
]

const sales = (row: number, column: number) => String(((row + 3) * (column + 7) * 37) % 900 + 100)

export const ScrollAreaBoth = Html.component({
  name: "ScrollAreaBoth",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    ScrollArea(h, {
      view: (scrollArea) =>
        ScrollAreaRoot(h, scrollArea, { class: "h-72 w-full max-w-md" }).children(
          ScrollAreaViewport(h, scrollArea).children(
            ScrollAreaContent(h, scrollArea).children(
              h.table.class("border-separate border-spacing-0 text-[13px] whitespace-nowrap tabular-nums").children(
                h.thead.children(
                  h.tr.class("text-muted-foreground").children(
                    h.th.class("border-b px-4 py-2.5 text-left font-medium").attr("scope", "col").children("Region"),
                    months.map((month) =>
                      h.th.class("border-b px-4 py-2.5 text-right font-medium").attr("scope", "col").children(month)
                    )
                  )
                ),
                h.tbody.children(
                  regions.map((region, row) =>
                    h.tr.children(
                      h.th.class("border-b px-4 py-2 text-left font-medium").attr("scope", "row").children(region),
                      months.map((_, column) =>
                        h.td.class("border-b px-4 py-2 text-right").children(sales(row, column))
                      )
                    )
                  )
                )
              )
            )
          ),
          ScrollAreaScrollbar(h, scrollArea),
          ScrollAreaScrollbar(h, scrollArea, { orientation: "horizontal" }),
          ScrollAreaCorner(h, scrollArea)
        )
    })
})
