import { Command, Component, Router, UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Effect, Schema } from "effect"
import { buttonVariants } from "#ui/button"
import { Icon } from "./components/Icon.ts"
import { Logo } from "./components/Logo.ts"
import { showcases } from "./lib/showcase.ts"
import { docs, headEntries } from "./lib/site.ts"
import { themes } from "./lib/themes.ts"
import { ComponentPage } from "./pages/ComponentPage.ts"
import { DocsPage } from "./pages/DocsPage.ts"
import { ComponentsIndex, Home } from "./pages/Home.ts"
import { AppRoute, componentHref, componentsHref, docsHref, homeHref } from "./routes.ts"

const Mode = Schema.Literals(["light", "dark"])

export const AppMessage = UiSchema.TaggedEnum({
  ChangedRoute: { route: AppRoute },
  ClickedTheme: { theme: Schema.String },
  ClickedThemeButton: {},
  ClickedThemeBackdrop: {},
  ClickedLightMode: {},
  ClickedDarkMode: {},
  UpdatedFilter: { value: Schema.String },
  ClickedMenu: {}
})

const ApplyTheme = Command.make(
  "ApplyTheme",
  { args: { theme: Schema.String, mode: Mode } },
  ({ theme, mode }) =>
    Effect.sync(() => {
      document.documentElement.dataset.theme = theme
      document.documentElement.classList.toggle("dark", mode === "dark")
      // The browser's own chrome takes the page's background.
      const background = getComputedStyle(document.documentElement).getPropertyValue("--background").trim()
      if (background !== "") document.querySelector('meta[name="theme-color"]')?.setAttribute("content", background)
      try {
        localStorage.setItem("gallery:theme", theme)
        localStorage.setItem("gallery:mode", mode)
      } catch {
        // Private browsing: the choice lasts for this visit only.
      }
    }).pipe(Effect.as(Component.noop))
)

export const App = Html.component({
  name: "App",
  props: Schema.Struct({ route: AppRoute, theme: Schema.String, mode: Mode }),
  model: Schema.Struct({
    route: AppRoute,
    theme: Schema.String,
    mode: Mode,
    filter: Schema.String,
    menuOpen: Schema.Boolean,
    themeOpen: Schema.Boolean
  }),
  message: AppMessage
}).make({
  init: ($) => ({
    route: $.props.route,
    theme: $.props.theme,
    mode: $.props.mode,
    filter: "",
    menuOpen: false,
    themeOpen: false
  }),
  update: {
    ChangedRoute: ($, { route }) => $.evolve({ route, menuOpen: false }),
    ClickedThemeButton: ($) => $.evolve({ themeOpen: (open) => !open }),
    ClickedThemeBackdrop: ($) => $.evolve({ themeOpen: false }),
    ClickedTheme: ($, { theme }) => $.evolve({ theme, themeOpen: false }).run(ApplyTheme.make({ theme, mode: $.model.mode })),
    ClickedLightMode: ($) =>
      $.evolve({ mode: "light" as const }).run(ApplyTheme.make({ theme: $.model.theme, mode: "light" })),
    ClickedDarkMode: ($) =>
      $.evolve({ mode: "dark" as const }).run(ApplyTheme.make({ theme: $.model.theme, mode: "dark" })),
    UpdatedFilter: ($, { value }) => $.evolve({ filter: value }),
    ClickedMenu: ($) => $.evolve({ menuOpen: (open) => !open })
  },
  subscriptions: ({ model }) => [
    Router.subscription(AppRoute, model.route, (route) => AppMessage.ChangedRoute({ route }))
  ],
  // The title, description, canonical URL, social tags and structured data of the page.
  head: ({ model }) => headEntries(model.route),
  view: (h, model) => {
    const { route } = model
    const isHome = route._tag === "Home"
    const currentPath = AppRoute.printPath(route)
    const current = themes.find((theme) => theme.id === model.theme) ?? themes[0]
    const filter = model.filter.trim().toLowerCase()
    const visible = showcases.filter((showcase) => showcase.name.toLowerCase().includes(filter))
    const navLink = (href: string, label: string) =>
      h.a.class("side-link").attrs({
        href,
        "aria-current": href === currentPath ? "page" : undefined
      }).children(label)

    return h.div.class("site").children(
      h.header.class("site-header").children(
        h.div.class("site-header-inner").children(
          !isHome && h.button.class("icon-button menu-button").attrs({
            type: "button",
            "aria-label": "Toggle navigation",
            "aria-expanded": model.menuOpen ? "true" : "false"
          }).on("click", AppMessage.ClickedMenu()).children(Icon(h, "menu")),
          h.a.class("brand").attr("href", homeHref).children(
            Logo(h),
            h.span.class("brand-name").children("effect", h.span.children("cn"))
          ),
          h.nav.class("top-nav").children(
            h.a.attrs({
              href: docsHref("introduction"),
              "aria-current": route._tag === "Docs" ? "page" : undefined
            }).children("Docs"),
            h.a.attrs({
              href: componentsHref,
              "aria-current": route._tag === "Components" || route._tag === "Component" ? "page" : undefined
            }).children("Components"),
            h.a.attr("href", docsHref("theming")).children("Themes")
          ),
          h.div.class("header-tools").children(
            h.div.class("theme-picker").children(
              h.button.class("theme-button").attrs({
                type: "button",
                "aria-haspopup": "true",
                "aria-expanded": model.themeOpen ? "true" : "false"
              }).on("click", AppMessage.ClickedThemeButton()).children(
                h.span.class("theme-dot").style({ "--swatch": current.swatch }),
                current.name,
                Icon(h, "chevronDown")
              ),
              model.themeOpen && h.div.class("theme-backdrop").on("click", AppMessage.ClickedThemeBackdrop()),
              model.themeOpen && h.div.class("theme-panel").attrs({ role: "group", "aria-label": "Theme" }).children(
                ...themes.map((theme) =>
                  h.button.class("theme-option").attrs({
                    type: "button",
                    "aria-pressed": model.theme === theme.id ? "true" : "false"
                  }).on("click", AppMessage.ClickedTheme({ theme: theme.id })).children(
                    h.span.class("theme-dot").style({ "--swatch": theme.swatch }),
                    theme.name
                  )
                )
              )
            ),
            h.span.class("header-rule"),
            // Both are drawn and the root's `dark` class shows one, so the prerendered
            // page has the right button before the app mounts.
            h.button.class("icon-button mode-button").attrs({
              type: "button",
              "aria-label": "Switch to light mode",
              "data-for-mode": "dark"
            }).on("click", AppMessage.ClickedLightMode()).children(Icon(h, "sun")),
            h.button.class("icon-button mode-button").attrs({
              type: "button",
              "aria-label": "Switch to dark mode",
              "data-for-mode": "light"
            }).on("click", AppMessage.ClickedDarkMode()).children(Icon(h, "moon")),
            h.a.class("icon-button").attrs({
              href: "https://github.com/Effect-TS/ui",
              target: "_blank",
              rel: "noreferrer",
              "aria-label": "Effect UI on GitHub"
            }).children(Icon(h, "github"))
          )
        )
      ),
      isHome
        ? h.main.class("site-main").children(Home(h))
        : h.div.class("docs-layout").children(
          h.aside.class("sidebar").attr("data-open", model.menuOpen ? "" : undefined).children(
            h.div.class("side-group").children(
              h.p.class("side-title").children("Getting started"),
              ...docs.map((doc) => navLink(docsHref(doc.slug), doc.title))
            ),
            h.div.class("side-group").children(
              h.p.class("side-title").children("Components"),
              h.label.class("side-filter").children(
                Icon(h, "search"),
                h.input.attrs({ type: "search", placeholder: "Filter…", "aria-label": "Filter components" })
                  .value(model.filter)
                  .on("input", ({ value }) => AppMessage.UpdatedFilter({ value }))
              ),
              ...visible.map((showcase) => navLink(componentHref(showcase.slug), showcase.name)),
              visible.length === 0 && h.p.class("side-empty").children("No components match.")
            )
          ),
          h.main.class("site-main").children(
            AppRoute.match(route, {
              Home: () => undefined,
              Docs: ({ params }) => DocsPage(h, { key: params.slug, props: { slug: params.slug } }),
              Components: () => ComponentsIndex(h),
              Component: ({ params }) => ComponentPage(h, { key: params.slug, props: { slug: params.slug } }),
              NotFound: () =>
                h.article.class("page").children(
                  h.h1.children("Page not found"),
                  h.p.class("lead").children("Nothing lives at this address."),
                  h.a.class(buttonVariants()).attr("href", homeHref).children("Back home")
                )
            })
          )
        ),
      h.footer.class("site-footer").children(
        h.p.children(
          "effectcn is built with ",
          h.a.attrs({ href: "https://ui.effect.website", target: "_blank", rel: "noreferrer" }).children("Effect UI"),
          " and @effect/ui-kit. Not affiliated with Effectful Technologies."
        )
      )
    )
  }
})
