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

const NavigationMenuCurrentPageMessage = UiSchema.TaggedEnum({
  RequestedOpenNavigationMenu: { value: Schema.String },
  RequestedCloseNavigationMenu: {},
  ClickedLink: { path: Schema.String }
})

const guides = [
  { path: "#install", title: "Install", text: "Add the package and run it." },
  { path: "#configure", title: "Configure", text: "Pick a theme and a font." },
  { path: "#deploy", title: "Deploy", text: "Ship it to production." }
]

export const NavigationMenuCurrentPage = Html.component({
  name: "NavigationMenuCurrentPage",
  model: Schema.Struct({ open: Schema.NullOr(Schema.String), path: Schema.String }),
  message: NavigationMenuCurrentPageMessage
}).make({
  init: () => ({ open: null, path: "#configure" }),
  update: {
    RequestedOpenNavigationMenu: ($, { value }) => $.evolve({ open: value }),
    RequestedCloseNavigationMenu: ($) => $.evolve({ open: null }),
    ClickedLink: ($, { path }) => $.evolve({ path })
  },
  view: (h, model) =>
    NavigationMenu(h, {
      props: { value: model.open, sideOffset: 8, align: "start" },
      onEmit: {
        RequestedOpen: ({ value }) => NavigationMenuCurrentPageMessage.RequestedOpenNavigationMenu({ value }),
        RequestedClose: () => NavigationMenuCurrentPageMessage.RequestedCloseNavigationMenu(),
        Settled: () => undefined
      },
      view: (navigationMenu) =>
        NavigationMenuRoot(h, navigationMenu, { label: "Docs" }).children(
          NavigationMenuList(h, navigationMenu).children(
            NavigationMenuItem(h, navigationMenu, { key: "guides" }).children(
              NavigationMenuTrigger(h, navigationMenu, {
                value: "guides",
                class: guides.some((guide) => guide.path === model.path) ? "text-foreground" : undefined
              }).children("Guides", NavigationMenuChevron(h))
            ),
            NavigationMenuItem(h, navigationMenu, { key: "reference" }).children(
              NavigationMenuLink(h, navigationMenu, { href: "#reference", active: model.path === "#reference" })
                .on("click", NavigationMenuCurrentPageMessage.ClickedLink({ path: "#reference" }), { preventDefault: "always" })
                .children("Reference")
            )
          ),
          NavigationMenuPortal(h, navigationMenu)?.children(
            NavigationMenuPositioner(h, navigationMenu).children(
              NavigationMenuPopup(h, navigationMenu).children(
                NavigationMenuViewport(h, navigationMenu).children(
                  navigationMenu.value === "guides" && h.div.class("flex w-60 flex-col gap-1 p-2").children(
                    guides.map((guide) =>
                      NavigationMenuPanelLink(h, navigationMenu, { href: guide.path, active: guide.path === model.path })
                        .key(guide.path)
                        .on("click", NavigationMenuCurrentPageMessage.ClickedLink({ path: guide.path }), { preventDefault: "always" })
                        .children(h.span.children(guide.title), h.p.children(guide.text))
                    )
                  )
                )
              )
            )
          )
        )
    })
})
