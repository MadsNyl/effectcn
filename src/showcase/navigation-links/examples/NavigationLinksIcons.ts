import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { NavigationLinks } from "@effect/ui-kit"
import { Schema } from "effect"
import { NavigationLinksBadge, NavigationLinksItem, NavigationLinksLink, NavigationLinksList, NavigationLinksRoot } from "#ui/navigation-links"

const NavigationLinksIconsMessage = UiSchema.TaggedEnum({
  ClickedLink: { path: Schema.String }
})

const pages = [
  { path: "#inbox", label: "Inbox", count: 12, icon: "M3 13h5l1.5 3h5L16 13h5M5 5h14l2 8v6H3v-6Z" },
  { path: "#drafts", label: "Drafts", count: 3, icon: "M6 3h9l4 4v14H6zM14 3v5h5" },
  { path: "#sent", label: "Sent", count: 0, icon: "M21 3 10 14M21 3l-7 18-4-7-7-4Z" },
  { path: "#archive", label: "Archive", count: 0, icon: "M3 4h18v4H3zM5 8v12h14V8M10 12h4" }
]

export const NavigationLinksIcons = Html.component({
  name: "NavigationLinksIcons",
  model: Schema.Struct({ path: Schema.String }),
  message: NavigationLinksIconsMessage
}).make({
  init: () => ({ path: "#inbox" }),
  update: {
    ClickedLink: ($, { path }) => $.evolve({ path })
  },
  view: (h, model) =>
    NavigationLinks(h, {
      props: { orientation: "vertical" },
      view: (navigationLinks) =>
        NavigationLinksRoot(h, navigationLinks, { label: "Mailboxes", orientation: "vertical", class: "w-56" }).children(
          NavigationLinksList(h, navigationLinks).children(
            pages.map((page) =>
              NavigationLinksItem(h, navigationLinks, { key: page.path }).children(
                NavigationLinksLink(h, navigationLinks, { href: page.path, active: page.path === model.path })
                  .on("click", NavigationLinksIconsMessage.ClickedLink({ path: page.path }), { preventDefault: "always" })
                  .children(
                  h.el("svg")
                    .attrs({
                      viewBox: "0 0 24 24",
                      fill: "none",
                      stroke: "currentColor",
                      "stroke-width": "2",
                      "stroke-linecap": "round",
                      "stroke-linejoin": "round",
                      "aria-hidden": "true"
                    })
                    .children(h.el("path").attr("d", page.icon)),
                  page.label,
                  page.count === 0 ? undefined : NavigationLinksBadge(h).children(String(page.count))
                )
              )
            )
          )
        )
    })
})
