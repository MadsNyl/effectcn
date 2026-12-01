import type { Html } from "@effect/ui/html"
import { buttonVariants } from "#ui/button"
import { Icon } from "../components/Icon.ts"
import { findShowcase, showcases } from "../lib/showcase.ts"
import { componentHref, componentsHref, docsHref } from "../routes.ts"

/**
 * The bento grid under the hero: one live example per tile, picked for
 * variety. `cols` and `rows` are spans in a 12-column grid.
 */
const bento: ReadonlyArray<{ slug: string; example: string; cols: number; rows?: number }> = [
  { slug: "calendar", example: "card", cols: 4, rows: 2 },
  { slug: "tabs", example: "forms", cols: 4, rows: 2 },
  { slug: "switch", example: "settings", cols: 4 },
  { slug: "slider", example: "range", cols: 4 },
  { slug: "button", example: "variants", cols: 5 },
  { slug: "otp-field", example: "basic", cols: 3 },
  { slug: "meter", example: "stat-card", cols: 4 },
  { slug: "accordion", example: "faq", cols: 5, rows: 2 },
  { slug: "avatar", example: "list", cols: 3, rows: 2 },
  { slug: "radio-group", example: "cards", cols: 4, rows: 2 },
  { slug: "select", example: "rich", cols: 3 },
  { slug: "toggle-group", example: "multiple", cols: 3 },
  { slug: "progress", example: "upload", cols: 3 },
  { slug: "number-field", example: "basic", cols: 3 },
  { slug: "combobox", example: "multiple", cols: 4 },
  { slug: "toast", example: "action", cols: 4 },
  { slug: "menu", example: "icons", cols: 4 }
]

export const ComponentCard = <M>(h: Html.H<M>, showcase: { slug: string; name: string; description: string }) =>
  h.a.class("card-link").attr("href", componentHref(showcase.slug)).children(
    h.span.class("card-link-title").children(showcase.name),
    h.span.class("card-link-text").children(showcase.description.replaceAll("`", ""))
  )

export const Home = <M>(h: Html.H<M>) =>
  h.div.class("home").children(
    h.section.class("hero").children(
      h.a.class("hero-pill").attrs({ href: "https://ui.effect.website", target: "_blank", rel: "noreferrer" })
        .children(h.span.class("hero-pill-dot"), "Effect UI is in public preview", Icon(h, "arrowRight")),
      h.h1.children("The foundation for your Effect design system"),
      h.p.class("lead").children(
        `All ${showcases.length} headless components of @effect/ui-kit, styled with Tailwind CSS. `,
        "Add one to your project as source, and it is yours to change."
      ),
      h.div.class("hero-actions").children(
        h.a.class(buttonVariants()).attr("href", docsHref("installation")).children("Get started"),
        h.a.class(buttonVariants({ variant: "ghost" })).attr("href", componentsHref).children("View components")
      )
    ),
    h.section.class("bento").children(
      ...bento.flatMap((tile) => {
        const showcase = findShowcase(tile.slug)
        const example = showcase?.examples.find((item) => item.id === tile.example) ?? showcase?.examples[0]
        return showcase && example
          ? [
            h.div.class("bento-tile").style({
              "--cols": String(tile.cols),
              "--rows": String(tile.rows ?? 1)
            }).children(
              h.a.class("bento-label").attr("href", componentHref(tile.slug)).children(showcase.name, Icon(h, "arrowRight")),
              h.div.class("bento-body").children(example.render(h))
            )
          ]
          : []
      })
    ),
    h.section.class("home-section").children(
      h.h2.children("Components"),
      h.p.class("muted").children("Every component the kit ships, each with variants and the code behind them."),
      h.div.class("card-grid").children(...showcases.map((showcase) => ComponentCard(h, showcase)))
    )
  )

export const ComponentsIndex = <M>(h: Html.H<M>) =>
  h.article.class("page").children(
    h.header.class("page-header").children(
      h.h1.children("Components"),
      h.p.class("lead").children(
        `The ${showcases.length} components of @effect/ui-kit. Each page has live examples, the code they run and the styles to copy.`
      )
    ),
    h.div.class("card-grid").children(...showcases.map((showcase) => ComponentCard(h, showcase)))
  )
