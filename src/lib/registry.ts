/**
 * What the site and the Registry build agree on: the shadcn CLI version the
 * docs pin, the commands that install a Registry item with it, and what a
 * Component file needs besides itself.
 */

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
  `${runner[manager]} shadcn@${shadcnVersion} add ${names.map((name) => `@effectcn/${name}`).join(" ")}`

/** Packages the Installation guide pins, which no item may install: the CLI would re-pin them at its own version. */
const pinned = new Set(["effect", "@effect/ui", "@effect/ui-kit"])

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
