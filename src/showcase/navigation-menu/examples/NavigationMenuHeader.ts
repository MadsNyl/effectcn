import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { NavigationMenu } from "@effect/ui-kit"
import { Schema } from "effect"
import { NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuRoot } from "#ui/navigation-menu"

const NavigationMenuHeaderMessage = UiSchema.TaggedEnum({
  RequestedOpenNavigationMenu: { menu: Schema.String, value: Schema.String },
  RequestedCloseNavigationMenu: { menu: Schema.String },
  ClickedLink: { path: Schema.String }
})

const primary = [
  { path: "#product", label: "Product" },
  { path: "#pricing", label: "Pricing" },
  { path: "#changelog", label: "Changelog" }
]

const account = [
  { path: "#sign-in", label: "Sign in" },
  { path: "#sign-up", label: "Get started" }
]

export const NavigationMenuHeader = Html.component({
  name: "NavigationMenuHeader",
  model: Schema.Struct({
    open: Schema.NullOr(Schema.Struct({ menu: Schema.String, value: Schema.String })),
    path: Schema.String
  }),
  message: NavigationMenuHeaderMessage
}).make({
  init: () => ({ open: null, path: "#pricing" }),
  update: {
    RequestedOpenNavigationMenu: ($, { menu, value }) => $.evolve({ open: { menu, value } }),
    RequestedCloseNavigationMenu: ($, { menu }) => $.model.open?.menu === menu ? $.evolve({ open: null }) : $.model,
    ClickedLink: ($, { path }) => $.evolve({ path })
  },
  view: (h, model) => {
    // Two menus under one parent each take a key, and each landmark its own label.
    const menu = (key: string, label: string, pages: ReadonlyArray<{ readonly path: string; readonly label: string }>) =>
      NavigationMenu(h, {
        key,
        props: { value: model.open?.menu === key ? model.open.value : null },
        onEmit: {
          RequestedOpen: ({ value }) => NavigationMenuHeaderMessage.RequestedOpenNavigationMenu({ menu: key, value }),
          RequestedClose: () => NavigationMenuHeaderMessage.RequestedCloseNavigationMenu({ menu: key }),
          Settled: () => undefined
        },
        view: (navigationMenu) =>
          NavigationMenuRoot(h, navigationMenu, { label }).children(
            NavigationMenuList(h, navigationMenu).children(
              pages.map((page) =>
                NavigationMenuItem(h, navigationMenu, { key: page.path }).children(
                  NavigationMenuLink(h, navigationMenu, { href: page.path, active: page.path === model.path })
                  .on("click", NavigationMenuHeaderMessage.ClickedLink({ path: page.path }), { preventDefault: "always" })
                  .children(page.label)
                )
              )
            )
          )
      })
    return h.header.class("flex w-full max-w-2xl items-center gap-4 rounded-lg border bg-card px-4 py-2").children(
      h.span.class("mr-2 text-sm font-semibold").children("Acme"),
      menu("primary", "Main", primary),
      h.div.class("ml-auto").children(menu("account", "Account", account))
    )
  }
})
