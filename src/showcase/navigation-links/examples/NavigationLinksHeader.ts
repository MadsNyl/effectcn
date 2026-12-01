import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { NavigationLinks } from "@effect/ui-kit"
import { Schema } from "effect"
import { NavigationLinksItem, NavigationLinksLink, NavigationLinksList, NavigationLinksRoot } from "#ui/navigation-links"

const NavigationLinksHeaderMessage = UiSchema.TaggedEnum({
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

export const NavigationLinksHeader = Html.component({
  name: "NavigationLinksHeader",
  model: Schema.Struct({ path: Schema.String }),
  message: NavigationLinksHeaderMessage
}).make({
  init: () => ({ path: "#pricing" }),
  update: {
    ClickedLink: ($, { path }) => $.evolve({ path })
  },
  view: (h, model) => {
    // Two lists under one parent each take a key, and each landmark its own label.
    const links = (key: string, label: string, pages: ReadonlyArray<{ readonly path: string; readonly label: string }>) =>
      NavigationLinks(h, {
        key,
        view: (navigationLinks) =>
          NavigationLinksRoot(h, navigationLinks, { label }).children(
            NavigationLinksList(h, navigationLinks).children(
              pages.map((page) =>
                NavigationLinksItem(h, navigationLinks, { key: page.path }).children(
                  NavigationLinksLink(h, navigationLinks, { href: page.path, active: page.path === model.path })
                  .on("click", NavigationLinksHeaderMessage.ClickedLink({ path: page.path }), { preventDefault: "always" })
                  .children(page.label)
                )
              )
            )
          )
      })
    return h.header.class("flex w-full max-w-2xl items-center gap-4 rounded-lg border bg-card px-4 py-2").children(
      h.span.class("mr-2 text-sm font-semibold").children("Acme"),
      links("primary", "Main", primary),
      h.div.class("ml-auto").children(links("account", "Account", account))
    )
  }
})
