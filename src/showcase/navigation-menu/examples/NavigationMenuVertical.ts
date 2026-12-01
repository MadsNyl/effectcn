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

const NavigationMenuVerticalMessage = UiSchema.TaggedEnum({
  RequestedOpenNavigationMenu: { value: Schema.String },
  RequestedCloseNavigationMenu: {}
})

const sections = [
  {
    value: "projects",
    label: "Projects",
    links: [
      { href: "#website", title: "Website redesign", text: "Due in two weeks." },
      { href: "#mobile", title: "Mobile app", text: "In review." },
      { href: "#api", title: "Public API", text: "Planning." }
    ]
  },
  {
    value: "team",
    label: "Team",
    links: [
      { href: "#members", title: "Members", text: "Eight people." },
      { href: "#roles", title: "Roles", text: "Who can do what." }
    ]
  }
]

export const NavigationMenuVertical = Html.component({
  name: "NavigationMenuVertical",
  model: Schema.Struct({ open: Schema.NullOr(Schema.String) }),
  message: NavigationMenuVerticalMessage
}).make({
  init: () => ({ open: null }),
  update: {
    RequestedOpenNavigationMenu: ($, { value }) => $.evolve({ open: value }),
    RequestedCloseNavigationMenu: ($) => $.evolve({ open: null })
  },
  view: (h, model) =>
    NavigationMenu(h, {
      props: { value: model.open, orientation: "vertical", side: "right", align: "start", sideOffset: 8 },
      onEmit: {
        RequestedOpen: ({ value }) => NavigationMenuVerticalMessage.RequestedOpenNavigationMenu({ value }),
        RequestedClose: () => NavigationMenuVerticalMessage.RequestedCloseNavigationMenu(),
        Settled: () => undefined
      },
      view: (navigationMenu) => {
        const open = sections.find((section) => section.value === navigationMenu.value)
        return NavigationMenuRoot(h, navigationMenu, { label: "Workspace", orientation: "vertical", class: "w-48" }).children(
          NavigationMenuList(h, navigationMenu).children(
            NavigationMenuItem(h, navigationMenu, { key: "home" }).children(
              NavigationMenuLink(h, navigationMenu, { href: "#home", active: true }).children("Home")
            ),
            sections.map((section) =>
              NavigationMenuItem(h, navigationMenu, { key: section.value }).children(
                NavigationMenuTrigger(h, navigationMenu, { value: section.value }).children(
                  section.label,
                  NavigationMenuChevron(h)
                )
              )
            )
          ),
          NavigationMenuPortal(h, navigationMenu)?.children(
            NavigationMenuPositioner(h, navigationMenu).children(
              NavigationMenuPopup(h, navigationMenu).children(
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
