import type { View } from "@effect/ui"
import type { Html } from "@effect/ui/html"
import type { Code } from "./code.ts"

/** One live example of a component: a title, its source, and how to render it. */
export interface ExampleEntry {
  /** Unique within the page. Used as the anchor and the child key. */
  readonly id: string
  readonly title: string
  readonly description?: string
  /** `import code from "./examples/Name.ts?code"` */
  readonly code: Code
  /** `(h) => Name(h, {})`. The example is a component of its own. */
  readonly render: <M>(h: Html.H<M>) => View.Input<M>
  /** Stretch the preview instead of centring it. */
  readonly layout?: "center" | "stretch"
}

/** A page of the gallery: one `@effect/ui-kit` component. */
export interface ComponentEntry {
  /** The URL segment, kebab-case: `alert-dialog`. */
  readonly slug: string
  /** The export's name in `@effect/ui-kit`: `AlertDialog`. */
  readonly name: string
  /** One sentence shown under the title. */
  readonly description: string
  /** `view-function` keeps no state and takes no key. `component` is headless with parts. `module` is a helper module. */
  readonly kind: "component" | "view-function" | "module"
  /** `import source from "../../ui/<slug>.ts?code"`: the Tailwind component file a user copies. */
  readonly source: Code
  /** The first example is the hero at the top of the page. */
  readonly examples: ReadonlyArray<ExampleEntry>
  /** The parts the `view` closure receives, for the anatomy table. */
  readonly parts?: ReadonlyArray<{ readonly name: string; readonly description: string }>
  /** The props worth knowing, for the API table. */
  readonly props?: ReadonlyArray<{ readonly name: string; readonly type: string; readonly description: string }>
  /** The events mapped in `onEmit` (or `on<Event>` options). */
  readonly events?: ReadonlyArray<{ readonly name: string; readonly description: string }>
  /** The data attributes to style against. */
  readonly dataAttributes?: ReadonlyArray<{ readonly name: string; readonly description: string }>
}

const modules = import.meta.glob<{ readonly entry: ComponentEntry }>("../registry/*/index.ts")

/** Every component page, sorted by name. Filled by `loadRegistry` before the app mounts. */
export let registry: ReadonlyArray<ComponentEntry> = []

/**
 * Loads every page's entry. One that fails to load is left out and reported
 * in the console, so a broken page never takes the whole site down.
 */
export const loadRegistry = async (): Promise<void> => {
  const results = await Promise.allSettled(Object.values(modules).map((load) => load()))
  const failed = results.filter((result) => result.status === "rejected")
  for (const failure of failed) console.warn("A component page failed to load", failure.reason)
  registry = results
    .flatMap((result) => (result.status === "fulfilled" ? [result.value.entry] : []))
    .sort((a, b) => a.name.localeCompare(b.name))
}

export const findEntry = (slug: string): ComponentEntry | undefined =>
  registry.find((entry) => entry.slug === slug)

export const sourceUrl = (entry: ComponentEntry): string =>
  `https://github.com/Effect-TS/ui/blob/main/packages/ui-kit/src/${entry.name}.ts`
