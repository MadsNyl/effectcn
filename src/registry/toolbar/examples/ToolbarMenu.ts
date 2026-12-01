import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Button, Menu, Toolbar } from "@effect/ui-kit"
import { Schema } from "effect"
import { MenuChevron, MenuPopup, MenuPositioner, MenuRadioGroup, MenuRadioItem } from "#ui/menu"
import { ToolbarButton, ToolbarRoot, ToolbarSeparator } from "#ui/toolbar"

const ToolbarMenuMessage = UiSchema.TaggedEnum({
  RequestedOpenMenu: {},
  RequestedCloseMenu: {},
  PickedStyle: { value: Schema.String },
  PressedSmaller: {},
  PressedLarger: {}
})

const styles = [
  { value: "paragraph", label: "Paragraph" },
  { value: "heading-1", label: "Heading 1" },
  { value: "heading-2", label: "Heading 2" },
  { value: "quote", label: "Quote" },
  { value: "code", label: "Code block" }
]

export const ToolbarMenu = Html.component({
  name: "ToolbarMenu",
  model: Schema.Struct({ open: Schema.Boolean, style: Schema.String, size: Schema.Number }),
  message: ToolbarMenuMessage
}).make({
  init: () => ({ open: false, style: "paragraph", size: 14 }),
  update: {
    RequestedOpenMenu: ($) => $.evolve({ open: true }),
    RequestedCloseMenu: ($) => $.evolve({ open: false }),
    PickedStyle: ($, { value }) => $.evolve({ style: value }),
    PressedSmaller: ($) => $.evolve({ size: (size) => Math.max(10, size - 1) }),
    PressedLarger: ($) => $.evolve({ size: (size) => Math.min(24, size + 1) })
  },
  view: (h, model) =>
    Toolbar(h, {
      props: {
        items: [
          { value: "style" },
          { value: "smaller", disabled: model.size === 10 },
          { value: "larger", disabled: model.size === 24 }
        ]
      },
      view: (toolbar) =>
        ToolbarRoot(h, toolbar, { label: "Text" }).children(
          Menu(h, {
            // A trigger handles clicks on its own layer, so it takes the item's disabled state too.
            props: { open: model.open, items: styles.map((style) => ({ ...style, checked: style.value === model.style })), disabled: toolbar.isDisabled("style"), align: "start", sideOffset: 8 },
            onEmit: {
              RequestedOpen: () => ToolbarMenuMessage.RequestedOpenMenu(),
              RequestedClose: () => ToolbarMenuMessage.RequestedCloseMenu(),
              Picked: ({ value }) => ToolbarMenuMessage.PickedStyle({ value }),
              Highlighted: () => undefined,
              RequestedQuery: () => undefined,
              Settled: () => undefined
            },
            view: (menu) =>
              h.div.children(
                ToolbarButton(h, toolbar, { value: "style", size: "text", element: menu.trigger({ element: h.button }) })
                  .children(styles.find((style) => style.value === model.style)?.label, MenuChevron(h)),
                MenuPositioner(h, menu).children(
                  MenuPopup(h, menu).children(
                    MenuRadioGroup(h, menu, { label: "Text style" }).children(
                      styles.map(({ label, value }) =>
                        MenuRadioItem(h, menu, { value, closeOnClick: true }).children(label)
                      )
                    )
                  )
                )
              )
          }),
          ToolbarSeparator(h, toolbar),
          Button(h, {
            element: ToolbarButton(h, toolbar, { value: "smaller", label: "Smaller text" }),
            onPress: ToolbarMenuMessage.PressedSmaller()
          }).children("A−"),
          h.span.class("w-10 text-center text-xs text-muted-foreground tabular-nums").children(`${model.size}px`),
          Button(h, {
            element: ToolbarButton(h, toolbar, { value: "larger", label: "Larger text" }),
            onPress: ToolbarMenuMessage.PressedLarger()
          }).children("A+")
        )
    })
})
