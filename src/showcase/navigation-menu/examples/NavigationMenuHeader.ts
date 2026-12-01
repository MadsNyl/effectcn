import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { NavigationMenu } from "@effect/ui-kit"
import { Schema } from "effect"
import {
  NavigationMenuChevron,
  NavigationMenuItem,
  NavigationMenuLink,
  NavigationMenuList,
  NavigationMenuPanelLink,
  NavigationMenuPopup,
  NavigationMenuPortal,
  NavigationMenuPositioner,
  NavigationMenuRoot,
  NavigationMenuTrigger,
  NavigationMenuViewport
} from "#ui/navigation-menu"

const NavigationMenuHeaderMessage = UiSchema.TaggedEnum({
  RequestedOpenNavigationMenu: { value: Schema.String },
  RequestedCloseNavigationMenu: {}
})

const panels = {
  products: {
    label: "Products",
    class: "grid w-[440px] grid-cols-2 gap-1 p-2",
    links: [
      { href: "#analytics", title: "Analytics", text: "Dashboards for every team." },
      { href: "#automations", title: "Automations", text: "Workflows that run on their own." },
      { href: "#reports", title: "Reports", text: "Scheduled exports to your inbox." },
      { href: "#integrations", title: "Integrations", text: "Connect the tools you use." }
    ]
  },
  resources: {
    label: "Resources",
    class: "flex w-[260px] flex-col gap-1 p-2",
    links: [
      { href: "#guides", title: "Guides", text: "Step by step, from setup to scale." },
      { href: "#changelog", title: "Changelog", text: "What shipped this month." },
      { href: "#community", title: "Community", text: "Questions and answers." }
    ]
  }
} as const

type PanelName = keyof typeof panels

export const NavigationMenuHeader = Html.component({
  name: "NavigationMenuHeader",
  model: Schema.Struct({ open: Schema.NullOr(Schema.String) }),
  message: NavigationMenuHeaderMessage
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
        RequestedOpen: ({ value }) => NavigationMenuHeaderMessage.RequestedOpenNavigationMenu({ value }),
        RequestedClose: () => NavigationMenuHeaderMessage.RequestedCloseNavigationMenu(),
        Settled: () => undefined
      },
      view: (navigationMenu) => {
        const panel = (name: PanelName) =>
          h.div.class(panels[name].class).children(
            panels[name].links.map((link) =>
              NavigationMenuPanelLink(h, navigationMenu, { href: link.href }).key(link.href).children(
                h.span.children(link.title),
                h.p.children(link.text)
              )
            )
          )
        return NavigationMenuRoot(h, navigationMenu, { label: "Main" }).children(
          NavigationMenuList(h, navigationMenu).children(
            (Object.keys(panels) as Array<PanelName>).map((name) =>
              NavigationMenuItem(h, navigationMenu, { key: name }).children(
                NavigationMenuTrigger(h, navigationMenu, { value: name }).children(
                  panels[name].label,
                  NavigationMenuChevron(h)
                )
              )
            ),
            NavigationMenuItem(h, navigationMenu, { key: "pricing" }).children(
              NavigationMenuLink(h, navigationMenu, { href: "#pricing" }).children("Pricing")
            )
          ),
          NavigationMenuPortal(h, navigationMenu)?.children(
            NavigationMenuPositioner(h, navigationMenu).children(
              NavigationMenuPopup(h, navigationMenu).children(
                NavigationMenuViewport(h, navigationMenu).children(
                  navigationMenu.value === "products" || navigationMenu.value === "resources"
                    ? panel(navigationMenu.value)
                    : undefined
                )
              )
            )
          )
        )
      }
    })
})
