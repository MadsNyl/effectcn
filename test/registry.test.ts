import { readFileSync } from "node:fs"
import { Ajv } from "ajv"
import { beforeAll, describe, expect, it } from "vitest"
import { type RegistryItem, registryItems } from "../prerender/registry.ts"

/**
 * The Registry items the build publishes under /r, as the shadcn CLI reads
 * them. The schema is a copy of https://ui.shadcn.com/schema/registry-item.json.
 */
const root = new URL("../", import.meta.url).pathname
const read = (path: string) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8")
const validate = new Ajv({ strict: false, validateSchema: false }).compile(JSON.parse(read("test/fixtures/registry-item.schema.json")))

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
