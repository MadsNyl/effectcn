import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { NavigationLinks } from "@effect/ui-kit"
import { Schema } from "effect"
import { NavigationLinksItem, NavigationLinksLink, NavigationLinksList, NavigationLinksRoot } from "#ui/navigation-links"

const NavigationLinksBasicMessage = UiSchema.TaggedEnum({
  ClickedLink: { path: Schema.String }
})

const pages = [
  { path: "#overview", label: "Overview" },
  { path: "#customers", label: "Customers" },
  { path: "#products", label: "Products" },
  { path: "#settings", label: "Settings" }
]

export const NavigationLinksBasic = Html.component({
  name: "NavigationLinksBasic",
  model: Schema.Struct({ path: Schema.String }),
  message: NavigationLinksBasicMessage
}).make({
  init: () => ({ path: "#overview" }),
  update: {
    ClickedLink: ($, { path }) => $.evolve({ path })
  },
  view: (h, model) =>
    NavigationLinks(h, {
      view: (navigationLinks) =>
        NavigationLinksRoot(h, navigationLinks, { label: "Main" }).children(
          NavigationLinksList(h, navigationLinks).children(
            pages.map((page) =>
              NavigationLinksItem(h, navigationLinks, { key: page.path }).children(
                // In an app the current page comes from the route, and the click is the router's.
                NavigationLinksLink(h, navigationLinks, { href: page.path, active: page.path === model.path })
                  .on("click", NavigationLinksBasicMessage.ClickedLink({ path: page.path }), { preventDefault: "always" })
                  .children(page.label)
              )
            )
          )
        )
    })
})
