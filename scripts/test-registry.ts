/**
 * Installs the built Registry into a new project with the shadcn CLI, as a
 * user would, and checks the result. Run it with `pnpm test:registry`, which
 * builds first.
 *
 * 1. Follows the Installation guide in a temporary folder, step by step, from
 *    the same snippets and command the guide shows: `snippets/create.sh`, the
 *    compiler options, the Tailwind plugin and stylesheet, the `imports`
 *    field, `snippets/components.json` with its `@effectcn` registry pointed
 *    at `dist/r` served on localhost, `addCommand("pnpm", "button")`, then the Counter
 *    and `main.ts`. Every `add` is exactly the command the guide shows, run
 *    in the environment as it is: the CLI asks nothing, so it needs no `-y`.
 * 2. Adds every other item in `/r/registry.json`, then all of them again with
 *    another `style` in `components.json`: the Registry has one look whatever
 *    the style, so the second run must change nothing.
 * 3. Checks every installed file is byte-identical to its source, that
 *    `tailwind.css` has one `@custom-variant dark` line, that the Kit snapshot
 *    is unchanged, and that the app type-checks and builds.
 *
 * It needs the network (create-vite, the packages, the CLI). The folder is
 * removed when every check passes and kept, with its path printed, when one
 * fails.
 */
import { spawn } from "node:child_process"
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs"
import { createServer } from "node:http"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { addCommand, kitPackages, namespace, registryUrl } from "../src/lib/registry.ts"

const repo = new URL("../", import.meta.url).pathname
const dist = join(repo, "dist")
const ours = JSON.parse(readFileSync(join(repo, "package.json"), "utf8"))

if (!existsSync(join(dist, "r", "registry.json"))) throw new Error("test:registry: no dist/r/registry.json. Run `pnpm build` first.")
/** Every item the Registry indexes. */
const install: ReadonlyArray<string> = JSON.parse(readFileSync(join(dist, "r", "registry.json"), "utf8")).items.map(
  (item: { readonly name: string }) => item.name
)

interface Item {
  readonly name: string
  readonly registryDependencies?: ReadonlyArray<string>
  readonly files: ReadonlyArray<{ readonly path: string; readonly type: string; readonly target?: string }>
}
const readItem = (name: string): Item => JSON.parse(readFileSync(join(dist, "r", `${name}.json`), "utf8"))

/** Runs a command, printing its output. Asynchronous, so the server below keeps answering the CLI meanwhile. */
const run = (cwd: string, command: string, args: ReadonlyArray<string>): Promise<void> => {
  console.log(`$ ${command} ${args.join(" ")}`)
  return new Promise((resolve, reject) => {
    const child = spawn(command, args, { cwd, stdio: ["ignore", "inherit", "inherit"] })
    child.on("error", reject)
    child.on("exit", (code) => code === 0 ? resolve() : reject(new Error(`${command} ${args.join(" ")} exited with ${code}`)))
  })
}

// dist/r on localhost, as the site serves it.
const server = createServer((request, response) => {
  const name = /^\/r\/([a-z0-9-]+\.json)$/.exec(request.url ?? "")?.[1]
  const file = name === undefined ? undefined : join(dist, "r", name)
  if (file === undefined || !existsSync(file)) {
    response.statusCode = 404
    response.end()
    return
  }
  response.setHeader("content-type", "application/json")
  response.end(readFileSync(file))
})
await new Promise<void>((resolve) => server.listen(0, "127.0.0.1", resolve))
const address = server.address()
const port = typeof address === "object" && address !== null ? address.port : 0

const folder = mkdtempSync(join(tmpdir(), "effectcn-registry-"))
const app = join(folder, "my-app")
const failures: Array<string> = []
const check = (ok: boolean, what: string): void => {
  console.log(`${ok ? "ok  " : "FAIL"} ${what}`)
  if (!ok) failures.push(what)
}

try {
  const snippet = (name: string): string => readFileSync(join(repo, "snippets", name), "utf8")
  const json = (path: string) => JSON.parse(readFileSync(path, "utf8"))
  /** Runs a shell line from the guide, as a user pastes it. */
  const shell = (cwd: string, script: string) => run(cwd, "sh", ["-e", "-c", script])

  // The Installation guide, step by step.
  await shell(folder, snippet("create.sh"))

  const tsconfig = join(app, "tsconfig.json")
  const flags = Object.entries(JSON.parse(snippet("tsconfig.json")).compilerOptions)
    .map(([name, value]) => `\n    ${JSON.stringify(name)}: ${JSON.stringify(value)},`)
    .join("")
  writeFileSync(tsconfig, readFileSync(tsconfig, "utf8").replace(/"compilerOptions": \{/, `"compilerOptions": {${flags}`))

  writeFileSync(join(app, "vite.config.ts"), snippet("vite.config.ts"))
  mkdirSync(join(app, "src/styles"), { recursive: true })
  writeFileSync(join(app, "src/styles/tailwind.css"), snippet("tailwind.css"))

  const packageJson = json(join(app, "package.json"))
  writeFileSync(join(app, "package.json"), `${JSON.stringify({ ...packageJson, ...JSON.parse(snippet("package.json")) }, null, 2)}\n`)

  const componentsJson = (style: string): string =>
    snippet("components.json")
      .replace(registryUrl, `http://localhost:${port}/r/{name}.json`)
      .replace(/"style": "[^"]+"/, `"style": "${style}"`)
  writeFileSync(join(app, "components.json"), componentsJson("base-nova"))
  if (!readFileSync(join(app, "components.json"), "utf8").includes(`localhost:${port}`)) {
    throw new Error(`test:registry: snippets/components.json no longer names ${registryUrl}`)
  }

  await shell(app, addCommand("pnpm", "button"))
  writeFileSync(join(app, "src/Counter.ts"), snippet("Counter.ts"))
  writeFileSync(join(app, "src/main.ts"), snippet("main.ts"))

  // Everything else, then all of it again under another style: the second run must change nothing.
  const add = addCommand("pnpm", ...install)
  await shell(app, add)
  const tailwindCss = readFileSync(join(app, "src/styles/tailwind.css"), "utf8")
  writeFileSync(join(app, "components.json"), componentsJson("radix-lyra"))
  await shell(app, add)

  // Every file of every item that came with the install.
  const installed = new Set<string>()
  const visit = (name: string): void => {
    if (installed.has(name)) return
    installed.add(name)
    const item = readItem(name)
    for (const dependency of item.registryDependencies ?? []) visit(dependency.slice(`${namespace}/`.length))
    for (const file of item.files) {
      const target = file.target ?? join("src", file.path)
      const path = join(app, target)
      check(
        existsSync(path) && readFileSync(path).equals(readFileSync(join(repo, "src", file.path))),
        `${name}: ${target} is byte-identical to src/${file.path}`
      )
    }
  }
  for (const name of install) visit(name)

  const css = readFileSync(join(app, "src/styles/tailwind.css"), "utf8")
  check(css.split("@custom-variant dark").length - 1 === 1, "tailwind.css has one @custom-variant dark line")
  check(css === tailwindCss, "installing again under another style leaves tailwind.css as it was")

  const installedPackage = JSON.parse(readFileSync(join(app, "package.json"), "utf8"))
  for (const kit of kitPackages) {
    check(installedPackage.dependencies[kit] === ours.dependencies[kit], `${kit} is still ${ours.dependencies[kit]}`)
  }
  check(installedPackage.dependencies["tailwind-merge"] !== undefined, "tailwind-merge is installed")

  try {
    await run(app, "pnpm", ["exec", "tsc"])
    check(true, "tsc passes")
  } catch {
    check(false, "tsc passes")
  }
  try {
    await run(app, "pnpm", ["exec", "vite", "build"])
    check(true, "vite build passes")
  } catch {
    check(false, "vite build passes")
  }
} catch (error) {
  failures.push(String(error))
} finally {
  server.close()
}

if (failures.length > 0) {
  console.error(`\ntest:registry: ${failures.length} failed. The project is in ${app}`)
  process.exit(1)
}
rmSync(folder, { recursive: true })
console.log(`\ntest:registry: ${install.length} items installed and checked`)
