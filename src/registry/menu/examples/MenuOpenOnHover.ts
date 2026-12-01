import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Menu } from "@effect/ui-kit"
import { Schema } from "effect"
import { MenuChevron, MenuLinkItem, MenuPopup, MenuPositioner, MenuShortcut, MenuTrigger } from "#ui/menu"

const MenuOpenOnHoverMessage = UiSchema.TaggedEnum({
  RequestedOpenMenu: {},
  RequestedCloseMenu: {}
})

const resources = [
  { value: "docs", label: "Documentation", href: "https://effect.website/docs" },
  { value: "github", label: "GitHub", href: "https://github.com/Effect-TS/ui" },
  { value: "discord", label: "Discord", href: "https://discord.gg/effect-ts" }
]

export const MenuOpenOnHover = Html.component({
  name: "MenuOpenOnHover",
  model: Schema.Struct({ open: Schema.Boolean }),
  message: MenuOpenOnHoverMessage
}).make({
  init: () => ({ open: false }),
  update: {
    RequestedOpenMenu: ($) => $.evolve({ open: true }),
    RequestedCloseMenu: ($) => $.evolve({ open: false })
  },
  view: (h, model) =>
    Menu(h, {
      props: { open: model.open, items: resources, openOnHover: true, delay: 80, closeDelay: 120, sideOffset: 6 },
      onEmit: {
        RequestedOpen: () => MenuOpenOnHoverMessage.RequestedOpenMenu(),
        RequestedClose: () => MenuOpenOnHoverMessage.RequestedCloseMenu(),
        Picked: () => undefined,
        Highlighted: () => undefined,
        RequestedQuery: () => undefined,
        Settled: () => undefined
      },
      view: (menu) =>
        h.div.children(
          MenuTrigger(h, menu, { variant: "ghost" }).children("Resources", MenuChevron(h)),
          MenuPositioner(h, menu).children(
            MenuPopup(h, menu).children(
              resources.map(({ href, label, value }) =>
                MenuLinkItem(h, menu, { value, href, closeOnClick: true })
                  .attrs({ target: "_blank", rel: "noreferrer" })
                  .children(label, MenuShortcut(h).children("↗"))
              )
            )
          )
        )
    })
})
