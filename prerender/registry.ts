import { readdir, readFile } from "node:fs/promises"
import { join } from "node:path"
import postcss, { type ChildNode, type Container } from "postcss"

/**
 * The Registry: one shadcn registry item per Component file, plus `base`,
 * which every item depends on. The build writes each to `/r/<name>.json`.
 */

export interface RegistryFile {
  readonly path: string
  readonly type: "registry:lib" | "registry:ui" | "registry:file"
  readonly target?: string
  readonly content: string
}

export interface RegistryItem {
  readonly $schema: "https://ui.shadcn.com/schema/registry-item.json"
  readonly name: string
  readonly type: "registry:lib" | "registry:ui"
  readonly description?: string
  readonly dependencies?: ReadonlyArray<string>
  readonly registryDependencies?: ReadonlyArray<string>
  readonly files: ReadonlyArray<RegistryFile>
  readonly cssVars?: { readonly theme: Readonly<Record<string, string>> }
  readonly css?: CssBlock
}

/** A stylesheet as the shadcn CLI merges it into a project's `tailwind.css`: selectors and at-rules to blocks, properties to values. */
export interface CssBlock {
  readonly [key: string]: string | CssBlock
}

const schema = "https://ui.shadcn.com/schema/registry-item.json"

const source = (root: string, path: string): Promise<string> => readFile(join(root, "src", path), "utf8")

/**
 * Where the Installation guide's `components.json` puts `tailwind.css`. The
 * stylesheets it imports install beside it, so its `@import "./tokens.css"`
 * resolves.
 */
const stylesDir = "src/styles"

const oneLine = (text: string): string => text.replace(/\s+/g, " ").trim()

const block = (container: Container): CssBlock => {
  const result: Record<string, string | CssBlock> = {}
  container.each((node) => {
    if (node.type === "decl") result[node.prop] = oneLine(node.important ? `${node.value} !important` : node.value)
    else if (node.type === "rule") result[oneLine(node.selector)] = block(node)
    else if (node.type === "atrule") result[oneLine(`@${node.name} ${node.params}`)] = block(node)
  })
  return result
}

const unsupported = (node: ChildNode): never => {
  throw new Error(`registry: src/styles/tailwind.css has a rule the base item can't carry: ${node.toString().slice(0, 80)}`)
}

/**
 * `src/styles/tailwind.css`, split the way the shadcn CLI installs a stylesheet:
 * the files it imports ship as files, the `@theme` tokens as `cssVars.theme`,
 * and every other rule as `css`, merged into the project's own `tailwind.css`.
 * Tailwind itself is the project's: the guide's `tailwind.css` imports it.
 */
const themeCss = async (root: string) => {
  const sheet = postcss.parse(await source(root, "styles/tailwind.css"))
  const imports: Array<string> = []
  const theme: Record<string, string> = {}
  const css: Record<string, string | CssBlock> = {}
  sheet.each((node) => {
    if (node.type === "comment") return
    if (node.type !== "atrule") return unsupported(node)
    if (node.name === "import") {
      const file = /^"\.\/([\w-]+\.css)"$/.exec(node.params)?.[1]
      if (node.params === `"tailwindcss"`) return
      if (file === undefined) return unsupported(node)
      imports.push(file)
      css[`@import "./${file}"`] = {}
    } else if (node.name === "custom-variant") {
      css[oneLine(`@custom-variant ${node.params}`)] = {}
    } else if (node.name === "theme") {
      node.each((child) => {
        if (child.type === "decl") theme[child.prop.replace(/^--/, "")] = oneLine(child.value)
        else if (child.type === "atrule" && child.name === "keyframes") css[`@keyframes ${child.params}`] = block(child)
        else if (child.type !== "comment") unsupported(child)
      })
    } else {
      css[oneLine(`@${node.name} ${node.params}`)] = block(node)
    }
  })
  const files = await Promise.all(imports.map(async (file): Promise<RegistryFile> => ({
    path: `styles/${file}`,
    type: "registry:file",
    target: `${stylesDir}/${file}`,
    content: await source(root, `styles/${file}`)
  })))
  return { files, theme, css }
}

/**
 * `cn` and the theme: tokens, every theme, and their mapping to Tailwind. It
 * installs `tailwind-merge` but not `@effect/ui`, `@effect/ui-kit` or
 * `effect`: the CLI would add them at its own version and re-pin the
 * project's Kit snapshot, so the Installation guide pins them instead.
 */
export const baseItem = async (root: string): Promise<RegistryItem> => {
  const { files, theme, css } = await themeCss(root)
  return {
    $schema: schema,
    name: "base",
    type: "registry:lib",
    description: "The cn helper and the theme: tokens, every theme, and their mapping to Tailwind colours.",
    dependencies: ["tailwind-merge"],
    files: [{ path: "lib/cn.ts", type: "registry:lib", content: await source(root, "lib/cn.ts") }, ...files],
    cssVars: { theme },
    css
  }
}

/** Packages the Installation guide pins, which no item may install: the CLI would re-pin them at its own version. */
const pinned = new Set(["effect", "@effect/ui", "@effect/ui-kit"])

/** The package a bare import specifier names: `@scope/name/sub` is `@scope/name`, `name/sub` is `name`. */
const packageName = (specifier: string): string =>
  specifier.split("/").slice(0, specifier.startsWith("@") ? 2 : 1).join("/")

/**
 * What a Component file needs besides itself: the Registry items its `#ui/*`
 * imports name, and the packages its bare imports name, less the pinned ones.
 */
const imports = (content: string) => {
  const specifiers = [...content.matchAll(/(?:\bfrom|^\s*import)\s*"([^"]+)"/gm)].map((match) => match[1]!)
  const registryDependencies = new Set<string>()
  const dependencies = new Set<string>()
  for (const specifier of specifiers) {
    const ui = /^#ui\/([\w-]+)$/.exec(specifier)?.[1]
    if (ui !== undefined) registryDependencies.add(`@effectcn/${ui}`)
    else if (!/^[#./]|^node:/.test(specifier) && !pinned.has(packageName(specifier))) dependencies.add(packageName(specifier))
  }
  return { registryDependencies: [...registryDependencies].sort(), dependencies: [...dependencies].sort() }
}

/** The item for `src/ui/<slug>.ts`, with its dependencies read from its imports. */
export const componentItem = async (root: string, slug: string): Promise<RegistryItem> => {
  const content = await source(root, `ui/${slug}.ts`)
  const { registryDependencies, dependencies } = imports(content)
  return {
    $schema: schema,
    name: slug,
    type: "registry:ui",
    ...(dependencies.length > 0 ? { dependencies } : {}),
    registryDependencies: ["@effectcn/base", ...registryDependencies],
    files: [{ path: `ui/${slug}.ts`, type: "registry:ui", content }]
  }
}

/** Every item the build publishes: base, then one per Component file. */
export const registryItems = async (root: string): Promise<ReadonlyArray<RegistryItem>> => {
  const slugs = (await readdir(join(root, "src", "ui"))).filter((file) => file.endsWith(".ts")).map((file) => file.slice(0, -3)).sort()
  return [await baseItem(root), ...await Promise.all(slugs.map((slug) => componentItem(root, slug)))]
}

/** The origin the site and its Registry are served from. */
const homepage = "https://www.effectcn.com"

export interface RegistryIndex {
  readonly $schema: "https://ui.shadcn.com/schema/registry.json"
  readonly name: "effectcn"
  readonly homepage: string
  readonly items: ReadonlyArray<Omit<RegistryItem, "$schema" | "files"> & { readonly files: ReadonlyArray<Omit<RegistryFile, "content">> }>
}

/**
 * `/r/registry.json`: every item, as a flat registry. Its files carry no
 * `content`; the CLI fetches each item from `/r/<name>.json` beside it.
 */
export const registryIndex = (items: ReadonlyArray<RegistryItem>): RegistryIndex => ({
  $schema: "https://ui.shadcn.com/schema/registry.json",
  name: "effectcn",
  homepage,
  items: items.map(({ $schema: _, files, ...item }) => ({ ...item, files: files.map(({ content: _, ...file }) => file) }))
})
