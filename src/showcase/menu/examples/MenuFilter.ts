import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Menu } from "@effect/ui-kit"
import { Schema } from "effect"
import { MenuCheckboxItem, MenuChevron, MenuEmpty, MenuInput, MenuList, MenuPopup, MenuPositioner, MenuTrigger } from "#ui/menu"

const MenuFilterMessage = UiSchema.TaggedEnum({
  RequestedOpenMenu: {},
  RequestedCloseMenu: {},
  RequestedQueryMenu: { query: Schema.String },
  PickedMenuItem: { value: Schema.String, checked: Schema.Boolean }
})

const labels = [
  { value: "bug", label: "Bug" },
  { value: "documentation", label: "Documentation" },
  { value: "enhancement", label: "Enhancement" },
  { value: "good-first-issue", label: "Good first issue" },
  { value: "help-wanted", label: "Help wanted" },
  { value: "question", label: "Question" }
]

export const MenuFilter = Html.component({
  name: "MenuFilter",
  model: Schema.Struct({ open: Schema.Boolean, query: Schema.String, applied: Schema.Array(Schema.String) }),
  message: MenuFilterMessage
}).make({
  init: () => ({ open: false, query: "", applied: ["enhancement"] }),
  update: {
    RequestedOpenMenu: ($) => $.evolve({ open: true }),
    RequestedCloseMenu: ($) => $.evolve({ open: false }),
    RequestedQueryMenu: ($, { query }) => $.evolve({ query }),
    PickedMenuItem: ($, { checked, value }) =>
      $.evolve({ applied: (applied) => checked ? [...applied, value] : applied.filter((label) => label !== value) })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-4").children(
      Menu(h, {
        // Passing `query` turns filtering on, and focus stays in the input.
        props: { open: model.open, items: labels.map((label) => ({ ...label, checked: model.applied.includes(label.value) })), query: model.query, autoHighlight: true, align: "start", sideOffset: 6 },
        onEmit: {
          RequestedOpen: () => MenuFilterMessage.RequestedOpenMenu(),
          RequestedClose: () => MenuFilterMessage.RequestedCloseMenu(),
          RequestedQuery: ({ query }) => MenuFilterMessage.RequestedQueryMenu({ query }),
          Picked: ({ checked, value }) => MenuFilterMessage.PickedMenuItem({ value, checked: checked === true }),
          Highlighted: () => undefined,
          Settled: () => undefined
        },
        view: (menu) =>
          h.div.children(
            MenuTrigger(h, menu).children("Labels", MenuChevron(h)),
            MenuPositioner(h, menu).children(
              MenuPopup(h, menu).children(
                MenuInput(h, menu, { placeholder: "Filter labels…" }),
                MenuList(h, menu).children(
                  labels.map(({ label, value }) =>
                    MenuCheckboxItem(h, menu, { value }).children(label)
                  )
                ),
                MenuEmpty(h, menu)?.children("No label found")
              )
            )
          )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(
        model.applied.length === 0 ? "No labels" : `Labels: ${model.applied.join(", ")}`
      )
    )
})
