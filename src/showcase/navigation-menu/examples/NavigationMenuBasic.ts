import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { NavigationMenu } from "@effect/ui-kit"
import { Schema } from "effect"
import { NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuRoot } from "#ui/navigation-menu"

const NavigationMenuBasicMessage = UiSchema.TaggedEnum({
  RequestedOpenNavigationMenu: { value: Schema.String },
  RequestedCloseNavigationMenu: {},
  ClickedLink: { path: Schema.String }
})

const pages = [
  { path: "#overview", label: "Overview" },
  { path: "#customers", label: "Customers" },
  { path: "#products", label: "Products" },
  { path: "#settings", label: "Settings" }
]

export const NavigationMenuBasic = Html.component({
  name: "NavigationMenuBasic",
  model: Schema.Struct({ open: Schema.NullOr(Schema.String), path: Schema.String }),
  message: NavigationMenuBasicMessage
}).make({
  init: () => ({ open: null, path: "#overview" }),
  update: {
    RequestedOpenNavigationMenu: ($, { value }) => $.evolve({ open: value }),
    RequestedCloseNavigationMenu: ($) => $.evolve({ open: null }),
    ClickedLink: ($, { path }) => $.evolve({ path })
  },
  view: (h, model) =>
    NavigationMenu(h, {
      props: { value: model.open },
      onEmit: {
        RequestedOpen: ({ value }) => NavigationMenuBasicMessage.RequestedOpenNavigationMenu({ value }),
        RequestedClose: () => NavigationMenuBasicMessage.RequestedCloseNavigationMenu(),
        Settled: () => undefined
      },
      view: (navigationMenu) =>
        NavigationMenuRoot(h, navigationMenu, { label: "Main" }).children(
          NavigationMenuList(h, navigationMenu).children(
            pages.map((page) =>
              NavigationMenuItem(h, navigationMenu, { key: page.path }).children(
                // In an app the current page comes from the route, and the click is the router's.
                NavigationMenuLink(h, navigationMenu, { href: page.path, active: page.path === model.path })
                  .on("click", NavigationMenuBasicMessage.ClickedLink({ path: page.path }), { preventDefault: "always" })
                  .children(page.label)
              )
            )
          )
        )
    })
})
