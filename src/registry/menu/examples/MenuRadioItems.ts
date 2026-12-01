import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Menu } from "@effect/ui-kit"
import { Schema } from "effect"
import { MenuChevron, MenuLabel, MenuPopup, MenuPositioner, MenuRadioGroup, MenuRadioItem, MenuSeparator, MenuTrigger } from "#ui/menu"

const MenuRadioItemsMessage = UiSchema.TaggedEnum({
  RequestedOpenMenu: {},
  RequestedCloseMenu: {},
  PickedMenuItem: { value: Schema.String }
})

const fields = [
  { value: "name", label: "Name" },
  { value: "modified", label: "Date modified" },
  { value: "size", label: "Size" }
]

const orders = [
  { value: "ascending", label: "Ascending" },
  { value: "descending", label: "Descending" }
]

export const MenuRadioItems = Html.component({
  name: "MenuRadioItems",
  model: Schema.Struct({ open: Schema.Boolean, field: Schema.String, order: Schema.String }),
  message: MenuRadioItemsMessage
}).make({
  init: () => ({ open: false, field: "modified", order: "descending" }),
  update: {
    RequestedOpenMenu: ($) => $.evolve({ open: true }),
    RequestedCloseMenu: ($) => $.evolve({ open: false }),
    PickedMenuItem: ($, { value }) =>
      orders.some((order) => order.value === value) ? $.evolve({ order: value }) : $.evolve({ field: value })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-4").children(
      Menu(h, {
        props: {
          open: model.open,
          items: [
            ...fields.map((field) => ({ ...field, checked: field.value === model.field })),
            ...orders.map((order) => ({ ...order, checked: order.value === model.order }))
          ],
          align: "start",
          sideOffset: 6
        },
        onEmit: {
          RequestedOpen: () => MenuRadioItemsMessage.RequestedOpenMenu(),
          RequestedClose: () => MenuRadioItemsMessage.RequestedCloseMenu(),
          Picked: ({ value }) => MenuRadioItemsMessage.PickedMenuItem({ value }),
          Highlighted: () => undefined,
          RequestedQuery: () => undefined,
          Settled: () => undefined
        },
        view: (menu) => {
          const radioItem = ({ label, value }: { readonly value: string; readonly label: string }) =>
            MenuRadioItem(h, menu, { value }).children(label)
          return h.div.children(
            MenuTrigger(h, menu).children("Sort", MenuChevron(h)),
            MenuPositioner(h, menu).children(
              MenuPopup(h, menu).children(
                MenuLabel(h, menu, { group: "field" }).children("Sort by"),
                MenuRadioGroup(h, menu, { label: "Sort by" }).children(
                  fields.map(radioItem)
                ),
                MenuSeparator(h, menu),
                MenuLabel(h, menu, { group: "order" }).children("Order"),
                MenuRadioGroup(h, menu, { label: "Order" }).children(
                  orders.map(radioItem)
                )
              )
            )
          )
        }
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(`Sorted by ${model.field}, ${model.order}`)
    )
})
