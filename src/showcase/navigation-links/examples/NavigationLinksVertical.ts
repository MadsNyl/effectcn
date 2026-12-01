import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { NavigationLinks } from "@effect/ui-kit"
import { Schema } from "effect"
import { NavigationLinksItem, NavigationLinksLink, NavigationLinksList, NavigationLinksRoot, NavigationLinksTitle } from "#ui/navigation-links"

const NavigationLinksVerticalMessage = UiSchema.TaggedEnum({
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

export const NavigationLinksVertical = Html.component({
  name: "NavigationLinksVertical",
  model: Schema.Struct({ path: Schema.String }),
  message: NavigationLinksVerticalMessage
}).make({
  init: () => ({ path: "#installation" }),
  update: {
    ClickedLink: ($, { path }) => $.evolve({ path })
  },
  view: (h, model) =>
    NavigationLinks(h, {
      props: { orientation: "vertical" },
      view: (navigationLinks) =>
        NavigationLinksRoot(h, navigationLinks, { label: "Documentation", orientation: "vertical", class: "w-56" }).children(
          // One list, so ArrowDown and ArrowUp cross the section titles.
          NavigationLinksList(h, navigationLinks).children(
            sections.flatMap((section) => [
              NavigationLinksTitle(h, { key: section.title }).children(section.title),
              ...section.pages.map((page) =>
                NavigationLinksItem(h, navigationLinks, { key: page.path }).children(
                  NavigationLinksLink(h, navigationLinks, { href: page.path, active: page.path === model.path })
                  .on("click", NavigationLinksVerticalMessage.ClickedLink({ path: page.path }), { preventDefault: "always" })
                  .children(page.label)
                )
              )
            ])
          )
        )
    })
})
