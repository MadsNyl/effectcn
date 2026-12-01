import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { NavigationMenu } from "@effect/ui-kit"
import { Schema } from "effect"
import { NavigationMenuItem, NavigationMenuLink, NavigationMenuList, NavigationMenuRoot } from "#ui/navigation-menu"

const NavigationMenuSegmentedMessage = UiSchema.TaggedEnum({
  RequestedOpenNavigationMenu: { value: Schema.String },
  RequestedCloseNavigationMenu: {},
  ClickedLink: { path: Schema.String }
})

const pages = [
  { path: "#code", label: "Code" },
  { path: "#issues", label: "Issues" },
  { path: "#pull-requests", label: "Pull requests" },
  { path: "#insights", label: "Insights", disabled: true },
  { path: "#settings", label: "Settings" }
]

export const NavigationMenuSegmented = Html.component({
  name: "NavigationMenuSegmented",
  model: Schema.Struct({ open: Schema.NullOr(Schema.String), path: Schema.String }),
  message: NavigationMenuSegmentedMessage
}).make({
  init: () => ({ open: null, path: "#issues" }),
  update: {
    RequestedOpenNavigationMenu: ($, { value }) => $.evolve({ open: value }),
    RequestedCloseNavigationMenu: ($) => $.evolve({ open: null }),
    ClickedLink: ($, { path }) => $.evolve({ path })
  },
  view: (h, model) =>
    NavigationMenu(h, {
      props: { value: model.open },
      onEmit: {
        RequestedOpen: ({ value }) => NavigationMenuSegmentedMessage.RequestedOpenNavigationMenu({ value }),
        RequestedClose: () => NavigationMenuSegmentedMessage.RequestedCloseNavigationMenu(),
        Settled: () => undefined
      },
      view: (navigationMenu) =>
        NavigationMenuRoot(h, navigationMenu, { label: "Repository", variant: "segmented" }).children(
          NavigationMenuList(h, navigationMenu).children(
            pages.map((page) =>
              NavigationMenuItem(h, navigationMenu, { key: page.path }).children(
                NavigationMenuLink(h, navigationMenu, {
                  href: page.path,
                  active: page.path === model.path,
                  disabled: page.disabled
                })
                  .on(
                    "click",
                    () => page.disabled === true ? undefined : NavigationMenuSegmentedMessage.ClickedLink({ path: page.path }),
                    { preventDefault: "always" }
                  )
                  .children(page.label)
              )
            )
          )
        )
    })
})
