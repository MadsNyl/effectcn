import { Router } from "@effect/ui"
import { HtmlServer } from "@effect/ui/html"
import { Effect, References } from "effect"
import { App } from "./App.ts"
import { componentMarkdown, llmsFullTxt, llmsTxt } from "./lib/markdown.ts"
import { loadShowcases, showcases } from "./lib/showcase.ts"
import { docs, pageMeta, type PageMeta, site } from "./lib/site.ts"
import { themes } from "./lib/themes.ts"
import { AppRoute, componentHref, componentsHref, docsHref, homeHref } from "./routes.ts"

/**
 * The server entry of the build. `prerender/plugin.ts` loads this module
 * through Vite after `vite build` and writes what it returns to `dist`:
 * every route as HTML, so a crawler that runs no JavaScript reads the page.
 */
export interface PrerenderedPage {
  /** The route's path, or `/404` for the not-found page. */
  readonly path: string
  readonly meta: PageMeta
  /** The markup of `#app`. */
  readonly html: string
  /** The `<title>`, meta, link and JSON-LD tags. */
  readonly head: string
  /** The attributes of `<html>`. */
  readonly htmlAttributes: string
  /** The page as Markdown, where it is written from data. Docs pages are converted from `html`. */
  readonly markdown?: string
  /** The files the page is written from, for its last-modified date. */
  readonly sources: ReadonlyArray<string>
}

const render = (path: string, extra: Pick<PrerenderedPage, "markdown" | "sources">): Promise<PrerenderedPage> =>
  Effect.runPromise(
    Effect.gen(function*() {
      const route = yield* Router.currentRoute(AppRoute)
      // The theme and the mode are the defaults: the inline script in the
      // shell applies the visitor's own before the first paint.
      const rendered = yield* HtmlServer.renderToHtml(App, { route, theme: themes[0].id, mode: "light" as const })
      return {
        path,
        meta: pageMeta(route),
        html: rendered.html,
        head: rendered.head,
        htmlAttributes: rendered.htmlAttributes,
        ...extra
      }
    }).pipe(
      Effect.provide(Router.static({ routes: AppRoute, url: path })),
      // The client mounts fresh, so the render's notes about state it can't ship for hydration don't apply.
      Effect.provideService(References.MinimumLogLevel, "Error")
    )
  )

const shell = ["src/App.ts", "src/styles"]

export const prerender = async (): Promise<{
  readonly origin: string
  readonly themes: ReadonlyArray<{ readonly id: string; readonly name: string; readonly swatch: string }>
  readonly pages: ReadonlyArray<PrerenderedPage>
  readonly llmsTxt: string
  readonly llmsFullTxt: (docPages: ReadonlyArray<{ readonly markdown: string }>) => string
}> => {
  await loadShowcases()
  const pages: Array<PrerenderedPage> = []
  pages.push(await render(homeHref, { sources: [...shell, "src/pages/Home.ts", "src/showcase"] }))
  pages.push(await render(componentsHref, { sources: ["src/pages/Home.ts", "src/showcase"] }))
  for (const doc of docs) {
    pages.push(await render(docsHref(doc.slug), { sources: ["src/pages/DocsPage.ts", "snippets", "src/styles", "src/lib/cn.ts"] }))
  }
  for (const showcase of showcases) {
    pages.push(
      await render(componentHref(showcase.slug), {
        markdown: componentMarkdown(showcase),
        sources: [`src/ui/${showcase.slug}.ts`, `src/showcase/${showcase.slug}`, "src/pages/ComponentPage.ts"]
      })
    )
  }
  pages.push(await render("/404", { sources: [] }))
  return { origin: site.origin, themes, pages, llmsTxt: llmsTxt(), llmsFullTxt }
}
