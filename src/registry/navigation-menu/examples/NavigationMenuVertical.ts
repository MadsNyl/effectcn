import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { NavigationMenu } from "@effect/ui-kit"
import { Schema } from "effect"
import { NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuRoot, NavigationMenuTitle } from "#ui/navigation-menu"

const NavigationMenuVerticalMessage = UiSchema.TaggedEnum({
  RequestedOpenNavigationMenu: { value: Schema.String },
  RequestedCloseNavigationMenu: {},
  ClickedLink: { path: Schema.String }
})

const sections = [
  {
    title: "Getting started",
    pages: [
      { path: "#introduction", label: "Introduction" },
      { path: "#installation", label: "Installation" },
      { path: "#theming", label: "Theming" }
    ]
  },
  {
    title: "Components",
    pages: [
      { path: "#button", label: "Button" },
      { path: "#dialog", label: "Dialog" },
      { path: "#menu", label: "Menu" }
    ]
  }
]

export const NavigationMenuVertical = Html.component({
  name: "NavigationMenuVertical",
  model: Schema.Struct({ open: Schema.NullOr(Schema.String), path: Schema.String }),
  message: NavigationMenuVerticalMessage
}).make({
  init: () => ({ open: null, path: "#installation" }),
  update: {
    RequestedOpenNavigationMenu: ($, { value }) => $.evolve({ open: value }),
    RequestedCloseNavigationMenu: ($) => $.evolve({ open: null }),
    ClickedLink: ($, { path }) => $.evolve({ path })
  },
  view: (h, model) =>
    NavigationMenu(h, {
      props: { value: model.open, orientation: "vertical" },
      onEmit: {
        RequestedOpen: ({ value }) => NavigationMenuVerticalMessage.RequestedOpenNavigationMenu({ value }),
        RequestedClose: () => NavigationMenuVerticalMessage.RequestedCloseNavigationMenu(),
        Settled: () => undefined
      },
      view: (navigationMenu) =>
        NavigationMenuRoot(h, navigationMenu, { label: "Documentation", orientation: "vertical", class: "w-56" }).children(
          // One list, so ArrowDown and ArrowUp cross the section titles.
          NavigationMenuList(h, navigationMenu).children(
            sections.flatMap((section) => [
              NavigationMenuTitle(h, { key: section.title }).children(section.title),
              ...section.pages.map((page) =>
                NavigationMenuItem(h, navigationMenu, { key: page.path }).children(
                  NavigationMenuLink(h, navigationMenu, { href: page.path, active: page.path === model.path })
                  .on("click", NavigationMenuVerticalMessage.ClickedLink({ path: page.path }), { preventDefault: "always" })
                  .children(page.label)
                )
              )
            ])
          )
        )
    })
})
