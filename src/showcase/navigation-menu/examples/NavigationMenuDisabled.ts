import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { NavigationMenu } from "@effect/ui-kit"
import { Schema } from "effect"
import {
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

const NavigationMenuDisabledMessage = UiSchema.TaggedEnum({
  RequestedOpenNavigationMenu: { value: Schema.String },
  RequestedCloseNavigationMenu: {}
})

const menus = [
  {
    value: "billing",
    label: "Billing",
    disabled: false,
    links: [
      { href: "#invoices", title: "Invoices", text: "Download past invoices." },
      { href: "#plan", title: "Plan", text: "Team, billed yearly." }
    ]
  },
  {
    value: "admin",
    label: "Admin",
    disabled: true,
    links: []
  },
  {
    value: "support",
    label: "Support",
    disabled: false,
    links: [
      { href: "#help", title: "Help center", text: "Answers to common questions." },
      { href: "#contact", title: "Contact us", text: "We reply within a day." }
    ]
  }
]

export const NavigationMenuDisabled = Html.component({
  name: "NavigationMenuDisabled",
  model: Schema.Struct({ open: Schema.NullOr(Schema.String) }),
  message: NavigationMenuDisabledMessage
}).make({
  init: () => ({ open: null }),
  update: {
    RequestedOpenNavigationMenu: ($, { value }) => $.evolve({ open: value }),
    RequestedCloseNavigationMenu: ($) => $.evolve({ open: null })
  },
  view: (h, model) =>
    NavigationMenu(h, {
      props: { value: model.open, sideOffset: 8, align: "start" },
      onEmit: {
        RequestedOpen: ({ value }) => NavigationMenuDisabledMessage.RequestedOpenNavigationMenu({ value }),
        RequestedClose: () => NavigationMenuDisabledMessage.RequestedCloseNavigationMenu(),
        Settled: () => undefined
      },
      view: (navigationMenu) => {
        const open = menus.find((menu) => menu.value === navigationMenu.value)
        return NavigationMenuRoot(h, navigationMenu, { label: "Account" }).children(
          NavigationMenuList(h, navigationMenu).children(
            menus.map((menu) =>
              NavigationMenuItem(h, navigationMenu, { key: menu.value }).children(
                NavigationMenuTrigger(h, navigationMenu, { value: menu.value, disabled: menu.disabled }).children(
                  menu.label,
                  NavigationMenuChevron(h)
                )
              )
            )
          ),
          NavigationMenuPortal(h, navigationMenu)?.children(
            NavigationMenuPositioner(h, navigationMenu).children(
              NavigationMenuPopup(h, navigationMenu).children(
                NavigationMenuViewport(h, navigationMenu).children(
                  open === undefined ? undefined : h.div.class("flex w-60 flex-col gap-1 p-2").children(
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
