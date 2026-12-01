import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { NavigationLinks } from "@effect/ui-kit"
import { Schema } from "effect"
import { NavigationLinksItem, NavigationLinksLink, NavigationLinksList, NavigationLinksRoot } from "#ui/navigation-links"

const NavigationLinksSegmentedMessage = UiSchema.TaggedEnum({
  ClickedLink: { path: Schema.String }
})

const pages = [
  { path: "#code", label: "Code" },
  { path: "#issues", label: "Issues" },
  { path: "#pull-requests", label: "Pull requests" },
  { path: "#insights", label: "Insights", disabled: true },
  { path: "#settings", label: "Settings" }
]

export const NavigationLinksSegmented = Html.component({
  name: "NavigationLinksSegmented",
  model: Schema.Struct({ path: Schema.String }),
  message: NavigationLinksSegmentedMessage
}).make({
  init: () => ({ path: "#issues" }),
  update: {
    ClickedLink: ($, { path }) => $.evolve({ path })
  },
  view: (h, model) =>
    NavigationLinks(h, {
      view: (navigationLinks) =>
        NavigationLinksRoot(h, navigationLinks, { label: "Repository", variant: "segmented" }).children(
          NavigationLinksList(h, navigationLinks).children(
            pages.map((page) =>
              NavigationLinksItem(h, navigationLinks, { key: page.path }).children(
                NavigationLinksLink(h, navigationLinks, {
                  href: page.path,
                  active: page.path === model.path,
                  disabled: page.disabled
                })
                  .on(
                    "click",
                    () => page.disabled === true ? undefined : NavigationLinksSegmentedMessage.ClickedLink({ path: page.path }),
                    { preventDefault: "always" }
                  )
                  .children(page.label)
              )
            )
          )
        )
    })
})
