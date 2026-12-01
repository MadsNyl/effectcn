import { mkdirSync, mkdtempSync, readdirSync, readFileSync, writeFileSync } from "node:fs"
import { tmpdir } from "node:os"
import { join } from "node:path"
import { Ajv } from "ajv"
import { beforeAll, describe, expect, it } from "vitest"
import { componentItem, registryIndex, type RegistryItem, registryItems } from "../prerender/registry.ts"

/**
 * The Registry items the build publishes under /r, as the shadcn CLI reads
 * them. The schema is a copy of https://ui.shadcn.com/schema/registry-item.json.
 */
const root = new URL("../", import.meta.url).pathname
const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8")
const ajv = new Ajv({ strict: false, validateSchema: false })
ajv.addSchema(JSON.parse(read("test/fixtures/registry-item.schema.json")), "https://ui.shadcn.com/schema/registry-item.json")
const validate = ajv.getSchema("https://ui.shadcn.com/schema/registry-item.json")!
const validateRegistry = ajv.compile(JSON.parse(read("test/fixtures/registry.schema.json")))

let items: ReadonlyArray<RegistryItem>
const item = (name: string) => items.find((item) => item.name === name)!

beforeAll(async () => {
  items = await registryItems(root)
})

describe("registry items", () => {
  it("are valid against the shadcn registry-item schema", () => {
    expect(items.length).toBeGreaterThan(0)
    for (const item of items) {
      expect(validate(item), `${item.name}: ${JSON.stringify(validate.errors)}`).toBe(true)
    }
  })

  it("base brings cn and the theme files as they are in the source", () => {
    const files = Object.fromEntries(item("base").files.map((file) => [file.target ?? file.path, file.content]))
    expect(files).toEqual({
      "lib/cn.ts": read("src/lib/cn.ts"),
      "src/styles/tokens.css": read("src/styles/tokens.css"),
      "src/styles/themes.css": read("src/styles/themes.css")
    })
  })

  it("base installs tailwind-merge but never the kit, which the Installation guide pins", () => {
    expect(item("base").dependencies).toEqual(["tailwind-merge"])
  })

  it("base maps the tokens to Tailwind and merges the rest of tailwind.css into the project's", () => {
    const base = item("base")
    expect(base.cssVars?.theme).toMatchObject({
      "color-brand": "var(--brand)",
      "radius-md": "var(--radius)",
      "animate-indeterminate": "indeterminate 1.4s ease-in-out infinite"
    })
    expect(Object.keys(base.css ?? {})).toEqual([
      `@import "./tokens.css"`,
      `@import "./themes.css"`,
      "@custom-variant dark (&:is(.dark *))",
      "@keyframes indeterminate",
      "@layer base"
    ])
    expect(base.css?.["@layer base"]).toMatchObject({
      body: { "font-size": "14px", background: "var(--background)", color: "var(--foreground)" },
      "button:not(:disabled), [role=\"button\"]:not([aria-disabled=\"true\"])": { cursor: "pointer" }
    })
  })

  it("button is its Component file, as it is in the source, on top of base", () => {
    expect(item("button")).toMatchObject({
      type: "registry:ui",
      registryDependencies: ["@effectcn/base"],
      files: [{ path: "ui/button.ts", type: "registry:ui", content: read("src/ui/button.ts") }]
    })
  })
})

describe("every Component file", () => {
  const slugs = readdirSync(new URL("../src/ui", import.meta.url)).map((file) => file.replace(/\.ts$/, "")).sort()

  it("has an item", () => {
    expect(items.map((item) => item.name).sort()).toEqual(["base", ...slugs].sort())
  })

  it("takes its Registry dependencies from its #ui imports, on top of base", () => {
    expect(item("date-picker").registryDependencies).toEqual(["@effectcn/base", "@effectcn/calendar", "@effectcn/date-field"])
    expect(item("separator").registryDependencies).toEqual(["@effectcn/base"])
  })

  it("installs no packages when it imports only the kit, effect and its own files", () => {
    expect(item("date-picker").dependencies).toBeUndefined()
  })

  it("installs the packages it imports, except the kit and effect", async () => {
    const root = mkdtempSync(join(tmpdir(), "effectcn-registry-test-"))
    mkdirSync(join(root, "src/ui"), { recursive: true })
    writeFileSync(
      join(root, "src/ui/chart.ts"),
      [
        `import type { Html } from "@effect/ui/html"`,
        `import { Tooltip } from "@effect/ui-kit"`,
        `import { Option } from "effect"`,
        `import { Array } from "effect/Array"`,
        `import { cn } from "#lib/cn"`,
        `import { Popover } from "#ui/popover"`,
        `import {`,
        `  scaleLinear`,
        `} from "d3-scale"`,
        `import { format } from "@date-fns/utc/format"`,
        `export { x } from "#ui/tooltip"`,
        `import "./side-effect.css"`,
        ""
      ].join("\n")
    )
    const chart = await componentItem(root, "chart")
    expect(chart.dependencies).toEqual(["@date-fns/utc", "d3-scale"])
    expect(chart.registryDependencies).toEqual(["@effectcn/base", "@effectcn/popover", "@effectcn/tooltip"])
  })
})

describe("registry.json", () => {
  it("indexes every item as a flat registry, without file contents", () => {
    const index = registryIndex(items)
    expect(validateRegistry(index), JSON.stringify(validateRegistry.errors)).toBe(true)
    expect(index).toMatchObject({ name: "effectcn", homepage: "https://www.effectcn.com" })
    expect(index.items.map((entry) => entry.name)).toEqual(items.map((item) => item.name))
    for (const entry of index.items) {
      for (const file of entry.files) expect(file).not.toHaveProperty("content")
    }
    expect(index.items.find((entry) => entry.name === "date-picker")).toMatchObject({
      registryDependencies: ["@effectcn/base", "@effectcn/calendar", "@effectcn/date-field"],
      files: [{ path: "ui/date-picker.ts", type: "registry:ui" }]
    })
  })
})
