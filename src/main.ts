import { Router } from "@effect/ui"
import { BrowserHost, BrowserRouter } from "@effect/ui/html"
import { Effect, Layer } from "effect"
import { App } from "./App.ts"
import { loadShowcases } from "./lib/showcase.ts"
import { AppRoute } from "./routes.ts"
import "./styles/index.css"

await loadShowcases()

const { theme = "effect" } = document.documentElement.dataset
const mode = document.documentElement.classList.contains("dark") ? "dark" as const : "light" as const

const container = document.getElementById("app")!

const Main = BrowserHost.mount(
  App,
  Router.currentRoute(AppRoute).pipe(
    Effect.map((route) => ({ route, theme, mode }))
  ),
  container
).pipe(Layer.provide(BrowserRouter.layer({ routes: AppRoute })))

// The build prerendered this page into the container, so it is readable
// before this script runs and without it (see prerender/plugin.ts). The app
// mounts fresh and draws the same markup. The old markup goes in the task
// that draws the new, so no frame shows the page without either.
container.textContent = ""
Layer.launch(Main).pipe(Effect.runFork)
