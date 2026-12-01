import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { NavigationMenu } from "@effect/ui-kit"
import { Schema } from "effect"
import {
  NavigationMenuArrow,
  NavigationMenuChevron,
  NavigationMenuItem,
  NavigationMenuList,
  NavigationMenuPanelLink,
  NavigationMenuPopup,
  NavigationMenuPortal,
  NavigationMenuPositioner,
  NavigationMenuRoot,
  NavigationMenuTrigger,
  NavigationMenuViewport
} from "#ui/navigation-menu"

const NavigationMenuWithArrowMessage = UiSchema.TaggedEnum({
  RequestedOpenNavigationMenu: { value: Schema.String },
  RequestedCloseNavigationMenu: {}
})

const menus = [
  {
    value: "learn",
    label: "Learn",
    links: [
      { href: "#tutorial", title: "Tutorial", text: "Build a small app in an hour." },
      { href: "#concepts", title: "Concepts", text: "How the pieces fit together." }
    ]
  },
  {
    value: "company",
    label: "Company",
    links: [
      { href: "#about", title: "About", text: "Who we are." },
      { href: "#careers", title: "Careers", text: "Four open roles." },
      { href: "#press", title: "Press", text: "Logos and contacts." }
    ]
  }
]

export const NavigationMenuWithArrow = Html.component({
  name: "NavigationMenuWithArrow",
  model: Schema.Struct({ open: Schema.NullOr(Schema.String) }),
  message: NavigationMenuWithArrowMessage
}).make({
  init: () => ({ open: null }),
  update: {
    RequestedOpenNavigationMenu: ($, { value }) => $.evolve({ open: value }),
    RequestedCloseNavigationMenu: ($) => $.evolve({ open: null })
  },
  view: (h, model) =>
    NavigationMenu(h, {
      props: { value: model.open, sideOffset: 10 },
      onEmit: {
        RequestedOpen: ({ value }) => NavigationMenuWithArrowMessage.RequestedOpenNavigationMenu({ value }),
        RequestedClose: () => NavigationMenuWithArrowMessage.RequestedCloseNavigationMenu(),
        Settled: () => undefined
      },
      view: (navigationMenu) => {
        const open = menus.find((menu) => menu.value === navigationMenu.value)
        return NavigationMenuRoot(h, navigationMenu, { label: "Site" }).children(
          NavigationMenuList(h, navigationMenu).children(
            menus.map((menu) =>
              NavigationMenuItem(h, navigationMenu, { key: menu.value }).children(
                NavigationMenuTrigger(h, navigationMenu, { value: menu.value }).children(
                  menu.label,
                  NavigationMenuChevron(h)
                )
              )
            )
          ),
          NavigationMenuPortal(h, navigationMenu)?.children(
            NavigationMenuPositioner(h, navigationMenu).children(
              NavigationMenuPopup(h, navigationMenu).children(
                NavigationMenuArrow(h, navigationMenu),
                NavigationMenuViewport(h, navigationMenu).children(
                  open === undefined ? undefined : h.div.class("flex w-56 flex-col gap-1 p-2").children(
                    open.links.map((link) =>
                      NavigationMenuPanelLink(h, navigationMenu, { href: link.href }).key(link.href).children(
                        h.span.children(link.title),
                        h.p.children(link.text)
                      )
                    )
                  )
                )
              )
            )
          )
        )
      }
    })
})
