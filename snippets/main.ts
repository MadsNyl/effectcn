import { BrowserHost } from "@effect/ui/html"
import { Effect, Layer } from "effect"
import { Counter } from "./Counter.ts"
import "./styles/tailwind.css"

const Main = BrowserHost.mount(Counter, {}, document.getElementById("app")!)

Layer.launch(Main).pipe(Effect.runFork)
