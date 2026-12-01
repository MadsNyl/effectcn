import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import counterCode from "../../snippets/Counter.ts?code"
import createCode from "../../snippets/create.sh?code"
import mainCode from "../../snippets/main.ts?code"
import themeHtmlCode from "../../snippets/theme.html?code"
import tsconfigCode from "../../snippets/tsconfig.json?code"
import { CodeBlock } from "../components/CodeBlock.ts"
import { showcases } from "../lib/showcase.ts"
import { themes } from "../lib/themes.ts"
import { componentHref, componentsHref, docsHref } from "../routes.ts"
import tailwindCode from "../styles/tailwind.css?code"
import moreThemesCode from "../styles/themes.css?code"
import tokensCode from "../styles/tokens.css?code"
import buttonCode from "../ui/button.ts?code"
import cnCode from "../lib/cn.ts?code"
import packageCode from "../../snippets/package.json?code"
import viteCode from "../../snippets/vite.config.ts?code"
import { buttonVariants } from "#ui/button"

export { docs } from "../lib/site.ts"

const swatches = ["background", "foreground", "muted", "border", "primary", "brand", "brand-soft", "destructive"]

export const DocsPage = Html.component({
  name: "DocsPage",
  props: Schema.Struct({ slug: Schema.String }),
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) => {
    switch (h.props.slug) {
      case "introduction":
        return h.article.class("page").children(
          h.header.class("page-header").children(
            h.h1.children("Introduction"),
            h.p.class("lead").children(
              "effectcn is every @effect/ui-kit component as a styled file you copy into your project: the code is the documentation."
            )
          ),
          h.p.children(
            h.a.attrs({ href: "https://ui.effect.website", target: "_blank", rel: "noreferrer" }).children("Effect UI"),
            " is a frontend framework for Effect. A component is Schemas for its props, Model and messages, and pure ",
            h.code.children("init"),
            ", ",
            h.code.children("update"),
            " and ",
            h.code.children("view"),
            " functions. It continues Foldkit."
          ),
          h.p.children(
            h.code.children("@effect/ui-kit"),
            " is its component library. Each component owns the behaviour, the keyboard handling, the ARIA and the data attributes, and draws nothing. You write the markup with your own ",
            h.code.children("h"),
            " builders and style it."
          ),
          h.h2.id("what-is-effectcn").children("What is effectcn?"),
          h.p.children(
            `effectcn is a copy-the-code component library for Effect UI. It has ${showcases.length} components, from Accordion to Virtual List, each written as one TypeScript file that styles a headless `,
            h.code.children("@effect/ui-kit"),
            " component with Tailwind CSS classes."
          ),
          h.p.children(
            "It is built on three things: ",
            h.code.children("@effect/ui"),
            " for components, ",
            h.code.children("@effect/ui-kit"),
            " for behaviour and accessibility, and Tailwind CSS v4 for the look. Colours, radius and shadows come from theme tokens, which are CSS custom properties."
          ),
          h.p.children(
            "There is no installer and no package to depend on. You set a project up once by following ",
            h.a.attr("href", docsHref("installation")).children("Installation"),
            ", then copy a component's file from its page into ",
            h.code.children("src/ui/"),
            " and change it as you like. Every ",
            h.a.attr("href", componentsHref).children("component page"),
            " shows live examples, the code each one runs, the file to copy and the component's parts, props, events and data attributes."
          ),
          h.h2.children("What this is"),
          h.ul.class("list").children(
            h.li.children("Live examples of each component, in several variants, running the code shown under the Code tab."),
            h.li.children("One file per component, styled with Tailwind CSS classes that read a small set of theme tokens."),
            h.li.children("Sixteen themes, each with a light and a dark mode.")
          ),
          h.h2.children("What this is not"),
          h.p.children(
            "It is not a package. Nothing here is installed from a registry: you copy a component file into your project and own it from then on."
          ),
          h.div.class("hero-actions").children(
            h.a.class(buttonVariants()).attr("href", docsHref("installation")).children("Installation"),
            h.a.class(buttonVariants({ variant: "outline" })).attr("href", componentsHref).children("Components")
          )
        )
      case "installation":
        return h.article.class("page").children(
          h.header.class("page-header").children(
            h.h1.children("Installation"),
            h.p.class("lead").children("Start an Effect UI app with Tailwind CSS and add your first component by hand.")
          ),
          h.ol.class("steps").children(
            h.li.children(
              h.h2.children("Create the app"),
              h.p.children("Effect UI is in public preview and isn't on npm yet, so the packages install from snapshot builds."),
              CodeBlock(h, { key: "create", props: { code: createCode } })
            ),
            h.li.children(
              h.h2.children("Turn on the compiler options"),
              h.p.children(
                "Add both to ",
                h.code.children("tsconfig.json"),
                ". Without ",
                h.code.children("exactOptionalPropertyTypes"),
                ", mounting some components fails to type-check."
              ),
              CodeBlock(h, { key: "tsconfig", props: { code: tsconfigCode, title: "tsconfig.json" } })
            ),
            h.li.children(
              h.h2.children("Add Tailwind CSS"),
              h.p.children("The components are styled with Tailwind classes. Add its Vite plugin."),
              CodeBlock(h, { key: "vite", props: { code: viteCode, title: "vite.config.ts" } })
            ),
            h.li.children(
              h.h2.children("Add the theme"),
              h.p.children(
                "Two files: the tokens, and the stylesheet that imports Tailwind and maps the tokens to its colours. See ",
                h.a.attr("href", docsHref("theming")).children("Theming"),
                " for the themes."
              ),
              CodeBlock(h, { key: "tokens", props: { code: tokensCode, title: "src/styles/tokens.css", collapsible: true } }),
              CodeBlock(h, { key: "tailwind", props: { code: tailwindCode, title: "src/styles/tailwind.css", collapsible: true } })
            ),
            h.li.children(
              h.h2.children("Add the import aliases and the cn helper"),
              h.p.children(
                "Components import each other through ",
                h.code.children("#ui/*"),
                " and the helper through ",
                h.code.children("#lib/*"),
                ". Node, TypeScript and Vite all read the imports field, with no other config."
              ),
              CodeBlock(h, { key: "package", props: { code: packageCode, title: "package.json" } }),
              CodeBlock(h, { key: "cn", props: { code: cnCode, title: "src/lib/cn.ts" } })
            ),
            h.li.children(
              h.h2.children("Copy a component"),
              h.p.children(
                "Each component page has its file under Installation. This is ",
                h.a.attr("href", componentHref("button")).children("Button"),
                "."
              ),
              CodeBlock(h, { key: "button", props: { code: buttonCode, title: "src/ui/button.ts", collapsible: true } })
            ),
            h.li.children(
              h.h2.children("Write a component"),
              h.p.children("Button wraps the kit's Button: call it with h, pass the message for a press, and chain the label."),
              CodeBlock(h, { key: "counter", props: { code: counterCode, title: "src/Counter.ts" } })
            ),
            h.li.children(
              h.h2.children("Mount it"),
              CodeBlock(h, { key: "main", props: { code: mainCode, title: "src/main.ts" } })
            )
          )
        )
      case "theming":
        return h.article.class("page").children(
          h.header.class("page-header").children(
            h.h1.children("Theming"),
            h.p.class("lead").children("Colours, radius and shadows are custom properties. A theme is a set of values for them.")
          ),
          h.p.children(
            "Set ",
            h.code.children("data-theme"),
            " on the root element, and add the ",
            h.code.children("dark"),
            " class to it for dark mode. The switcher in the header does the same."
          ),
          CodeBlock(h, { key: "theme-html", props: { code: themeHtmlCode, title: "index.html" } }),
          h.h2.children("Themes"),
          h.div.class("theme-grid").children(
            ...themes.flatMap((theme) =>
              (["light", "dark"] as const).map((mode) =>
                h.div.class(mode === "dark" ? "theme-card dark" : "theme-card light").attr("data-theme", theme.id).children(
                  h.div.class("theme-card-head").children(
                    h.strong.children(theme.name),
                    h.span.class("muted").children(mode)
                  ),
                  h.div.class("theme-swatches").children(
                    ...swatches.map((token) =>
                      h.span.class("theme-swatch").attr("title", `--${token}`).style({ background: `var(--${token})` })
                    )
                  ),
                  h.div.class("flex flex-wrap gap-2").children(
                    h.span.class(buttonVariants({ size: "sm" })).children("Primary"),
                    h.span.class(buttonVariants({ size: "sm", variant: "brand" })).children("Brand"),
                    h.span.class(buttonVariants({ size: "sm", variant: "outline" })).children("Outline")
                  )
                )
              )
            )
          ),
          h.h2.children("Tokens"),
          h.p.children(
            "Most names will be familiar from other Tailwind component libraries. Three are ours: ",
            h.code.children("--brand"),
            " for what is selected or filled, ",
            h.code.children("--brand-soft"),
            " for a lighter brand fill that carries dark text, and ",
            h.code.children("--brand-wash"),
            " for a tint."
          ),
          CodeBlock(h, { key: "tokens", props: { code: tokensCode, title: "src/styles/tokens.css", collapsible: true } }),
          h.h2.children("More themes"),
          h.p.children("An optional second file with twelve more: Neutral, Zinc, Stone, Gray, Slate, Red, Rose, Orange, Green, Blue, Yellow and Violet."),
          CodeBlock(h, { key: "themes", props: { code: moreThemesCode, title: "src/styles/themes.css", collapsible: true } }),
          h.h2.children("Tailwind mapping"),
          h.p.children("The stylesheet that imports Tailwind and turns each token into a colour utility, such as bg-brand or text-muted-foreground."),
          CodeBlock(h, { key: "tailwind", props: { code: tailwindCode, title: "src/styles/tailwind.css", collapsible: true } })
        )
      default:
        return h.article.class("page").children(h.h1.children("Page not found"))
    }
  }
})
