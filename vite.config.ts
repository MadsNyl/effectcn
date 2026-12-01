import { readFile } from "node:fs/promises"
import { createCssVariablesTheme, createHighlighter, type Highlighter } from "shiki"
import tailwindcss from "@tailwindcss/vite"
import { defineConfig, type Plugin } from "vite"
import { prerenderPlugin } from "./prerender/plugin.ts"

/**
 * `import code from "./file.ts?code"` gives the file's source, highlighted at
 * build time: `{ raw, lang, lines }`, where each line is a list of
 * `[text, tokenKind?]` pairs. The gallery shows exactly the code it runs.
 */
const theme = createCssVariablesTheme({ name: "vars", variablePrefix: "--tk-", fontStyle: false })
const langs: Record<string, string> = { ts: "typescript", css: "css", sh: "bash", html: "html", json: "json" }
let highlighter: Promise<Highlighter> | undefined

const codePlugin = (): Plugin => ({
  name: "gallery-code",
  enforce: "pre",
  // A virtual id, so that Vite's CSS plugin leaves `file.css?code` alone.
  async resolveId(source, importer) {
    if (!source.endsWith("?code")) return
    const resolved = await this.resolve(source.slice(0, -"?code".length), importer)
    return resolved ? `\0code:${resolved.id}.js` : undefined
  },
  async load(id) {
    if (!id.startsWith("\0code:")) return
    const file = id.slice("\0code:".length, -".js".length)
    this.addWatchFile(file)
    const raw = (await readFile(file, "utf8")).trimEnd()
    const lang = langs[file.split(".").pop() ?? ""] ?? "text"
    highlighter ??= createHighlighter({ themes: [theme], langs: Object.values(langs) })
    const { tokens } = (await highlighter).codeToTokens(raw, { lang: lang as never, theme: "vars" })
    const lines = tokens.map((line) =>
      line.map((token) => {
        const kind = /--tk-token-([a-z-]+)/.exec(token.color ?? "")?.[1]
        return kind === undefined ? [token.content] : [token.content, kind]
      })
    )
    return { code: `export default ${JSON.stringify({ raw, lang, lines })}`, moduleType: "js" }
  }
})

export default defineConfig({
  // After a build, `prerenderPlugin` writes every route as static HTML, with the
  // sitemap, robots.txt, llms.txt and the Markdown twins. See prerender/plugin.ts.
  plugins: [codePlugin(), tailwindcss(), prerenderPlugin()],
  // One broken page shouldn't cover the others: errors go to the console.
  server: { hmr: { overlay: false } }
})
