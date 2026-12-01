import { Route } from "@effect/ui"
import { Schema } from "effect"

export const AppRoute = Route.union({
  Home: Route.make("/"),
  Docs: Route.make("/docs/:slug", { params: { slug: Schema.String } }),
  Components: Route.make("/components"),
  Component: Route.make("/components/:slug", { params: { slug: Schema.String } }),
  NotFound: Route.make("/*")
})
export type AppRoute = typeof AppRoute.Type

export const homeHref = AppRoute.print(AppRoute.Home())
export const componentsHref = AppRoute.print(AppRoute.Components())
export const docsHref = (slug: string): string => AppRoute.print(AppRoute.Docs({ params: { slug } }))
export const componentHref = (slug: string): string =>
  AppRoute.print(AppRoute.Component({ params: { slug } }))
