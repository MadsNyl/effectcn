import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Menu } from "@effect/ui-kit"
import { Schema } from "effect"
import { MenuCheckboxItem, MenuChevron, MenuGroup, MenuLabel, MenuPopup, MenuPositioner, MenuTrigger } from "#ui/menu"

const MenuCheckboxItemsMessage = UiSchema.TaggedEnum({
  RequestedOpenMenu: {},
  RequestedCloseMenu: {},
  PickedMenuItem: { value: Schema.String, checked: Schema.Boolean }
})

const panels = [
  { value: "status-bar", label: "Status bar" },
  { value: "activity-bar", label: "Activity bar" },
  { value: "minimap", label: "Minimap" },
  { value: "breadcrumbs", label: "Breadcrumbs", disabled: true }
]

export const MenuCheckboxItems = Html.component({
  name: "MenuCheckboxItems",
  model: Schema.Struct({ open: Schema.Boolean, shown: Schema.Array(Schema.String) }),
  message: MenuCheckboxItemsMessage
}).make({
  init: () => ({ open: false, shown: ["status-bar", "breadcrumbs"] }),
  update: {
    RequestedOpenMenu: ($) => $.evolve({ open: true }),
    RequestedCloseMenu: ($) => $.evolve({ open: false }),
    PickedMenuItem: ($, { checked, value }) =>
      $.evolve({ shown: (shown) => checked ? [...shown, value] : shown.filter((panel) => panel !== value) })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-4").children(
      Menu(h, {
        props: { open: model.open, items: panels.map((panel) => ({ ...panel, checked: model.shown.includes(panel.value) })), align: "start", sideOffset: 6 },
        onEmit: {
          RequestedOpen: () => MenuCheckboxItemsMessage.RequestedOpenMenu(),
          RequestedClose: () => MenuCheckboxItemsMessage.RequestedCloseMenu(),
          Picked: ({ checked, value }) => MenuCheckboxItemsMessage.PickedMenuItem({ value, checked: checked === true }),
          Highlighted: () => undefined,
          RequestedQuery: () => undefined,
          Settled: () => undefined
        },
        view: (menu) =>
          h.div.children(
            MenuTrigger(h, menu).children("View", MenuChevron(h)),
            MenuPositioner(h, menu).children(
              MenuPopup(h, menu).children(
                MenuGroup(h, menu, { group: "appearance" }).children(
                  MenuLabel(h, menu, { group: "appearance" }).children("Appearance"),
                  panels.map(({ label, value }) =>
                    MenuCheckboxItem(h, menu, { value }).children(label)
                  )
                )
              )
            )
          )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(`Showing ${model.shown.length} of ${panels.length}`)
    )
})
