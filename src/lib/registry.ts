/**
 * What the site, the Registry build and `test:registry` agree on: where the
 * Registry is served, the shadcn CLI version the docs pin, the commands that
 * install a Registry item with it, and what a Component file needs besides
 * itself. Plain Node can run it: no `?code` imports, no `import.meta.glob`.
 */

/** The canonical host of the site and its Registry. The root domain forwards here. */
export const origin = "https://www.effectcn.com"

/** Where the shadcn CLI fetches a Registry item, as `components.json` names it. */
export const registryUrl = `${origin}/r/{name}.json`

/** The namespace every Registry item is installed under. */
export const namespace = "@effectcn"

/** `button` as the CLI names it: `@effectcn/button`. */
export const itemName = (name: string): string => `${namespace}/${name}`

/** The shadcn schemas the Registry's JSON validates against. */
export const schemas = {
  item: "https://ui.shadcn.com/schema/registry-item.json",
  registry: "https://ui.shadcn.com/schema/registry.json"
} as const

/** The Kit snapshot: the packages the Installation guide pins, which no item may install, as the CLI would re-pin them. */
export const kitPackages = ["effect", "@effect/ui", "@effect/ui-kit"] as const

/** The packages the base item installs, for `cn`. */
export const basePackages = ["tailwind-merge"] as const

/** The shadcn CLI version every documented command pins. Moving it is a deliberate change. */
export const shadcnVersion = "4.23.1"

export const packageManagers = ["pnpm", "npm", "bun"] as const
export type PackageManager = (typeof packageManagers)[number]

const runner: Record<PackageManager, string> = {
  pnpm: "pnpm dlx",
  npm: "npx",
  bun: "bunx --bun"
}

/** The command that installs Registry items, always namespaced: a bare name would install a React component. */
export const addCommand = (manager: PackageManager, ...names: ReadonlyArray<string>): string =>
  `${runner[manager]} shadcn@${shadcnVersion} add ${names.map(itemName).join(" ")}`

const pinned = new Set<string>(kitPackages)

/** The package a bare import specifier names: `@scope/name/sub` is `@scope/name`, `name/sub` is `name`. */
const packageName = (specifier: string): string =>
  specifier.split("/").slice(0, specifier.startsWith("@") ? 2 : 1).join("/")

/**
 * What a Component file needs besides itself, read from its imports: the
 * Component files its `#ui/*` imports name (as slugs), and the packages its
 * bare imports name, less the pinned ones.
 */
export const componentDependencies = (content: string) => {
  const specifiers = [...content.matchAll(/(?:\bfrom|^\s*import)\s*"([^"]+)"/gm)].map((match) => match[1]!)
  const components = new Set<string>()
  const packages = new Set<string>()
  for (const specifier of specifiers) {
    const ui = /^#ui\/([\w-]+)$/.exec(specifier)?.[1]
    if (ui !== undefined) components.add(ui)
    else if (!/^[#./]|^node:/.test(specifier) && !pinned.has(packageName(specifier))) packages.add(packageName(specifier))
  }
  return { components: [...components].sort(), packages: [...packages].sort() }
}
