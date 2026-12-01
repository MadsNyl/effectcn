import { Html } from "@effect/ui/html"
import { VirtualList } from "@effect/ui-kit"
import { Schema } from "effect"
import {
  VirtualListTable as Table,
  VirtualListTableBody,
  VirtualListTableCell,
  VirtualListTableHead,
  VirtualListTableHeader,
  VirtualListTableRow,
  VirtualListViewport
} from "#ui/virtual-list"

const statuses = ["Paid", "Pending", "Refunded", "Failed"]
const customers = ["Ada Lovelace", "Grace Hopper", "Linus Torvalds", "Margaret Hamilton", "Alan Turing"]

const invoices = Array.from({ length: 5000 }, (_, index) => ({
  id: `INV-${String(index + 1).padStart(5, "0")}`,
  customer: customers[(index * 3) % customers.length]!,
  status: statuses[(index * 7) % statuses.length]!,
  amount: ((index * 7919) % 90000) / 100 + 20
}))

const money = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" })

export const VirtualListTable = Html.component({
  name: "VirtualListTable",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    // The header is row 1 of the table, so the body's rows count from 2.
    VirtualList(h, {
      props: {
        count: invoices.length,
        itemSize: 36,
        initialCount: 12,
        firstPosition: 2,
        setSize: invoices.length + 1
      },
      view: (virtualList) =>
        VirtualListViewport(h, virtualList, { class: "w-full max-w-xl" }).children(
          Table(h, virtualList).children(
            VirtualListTableHeader(h).children(
              h.tr.attr("aria-rowindex", "1").children(
                VirtualListTableHead(h).children("Invoice"),
                VirtualListTableHead(h).children("Customer"),
                VirtualListTableHead(h).children("Status"),
                VirtualListTableHead(h, { class: "text-right" }).children("Amount")
              )
            ),
            VirtualListTableBody(h, virtualList).children(
              virtualList.items.map((index) => {
                const invoice = invoices[index]!
                return VirtualListTableRow(h, virtualList, { index, key: invoice.id }).children(
                  VirtualListTableCell(h, { class: "font-mono text-xs" }).children(invoice.id),
                  VirtualListTableCell(h).children(invoice.customer),
                  VirtualListTableCell(h).children(
                    h.span
                      .class(
                        invoice.status === "Failed"
                          ? "rounded-sm bg-destructive/10 px-1.5 py-0.5 text-xs font-medium text-destructive"
                          : "rounded-sm bg-muted px-1.5 py-0.5 text-xs font-medium text-muted-foreground"
                      )
                      .children(invoice.status)
                  ),
                  VirtualListTableCell(h, { class: "text-right tabular-nums" }).children(money.format(invoice.amount))
                )
              })
            )
          )
        )
    })
})
