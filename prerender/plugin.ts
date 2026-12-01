import { existsSync, readFileSync, statSync } from "node:fs"
import { mkdir, readdir, readFile, stat, writeFile } from "node:fs/promises"
import { dirname, join, resolve } from "node:path"
import { createServer, type Plugin, type ResolvedConfig } from "vite"
import { htmlToMarkdown } from "./markdown.ts"
import { registryIndex, registryItems } from "./registry.ts"

/**
 * Prerenders the site after `vite build`, so every route is real HTML for
 * crawlers and language-model fetchers, which mostly run no JavaScript.
 *
 * It loads `src/prerender.ts` through Vite (the Showcases need
 * `import.meta.glob` and the `?code` imports), renders every route with
 * Effect UI's server renderer, and writes into the build's output folder:
 *
 *   <route>/index.html      the built shell with the page's head and markup
 *   404.html                the not-found page
 *   <route>.md              a Markdown twin of each component and docs page
 *   llms.txt, llms-full.txt the site for language models
 *   sitemap.xml, robots.txt
 *   r/<name>.json           the Registry items the shadcn CLI installs (see registry.ts)
 *   r/registry.json         the index of every item
 *
 * It is a `closeBundle` hook, so it runs for every `vite build`: `pnpm build`
 * and the deploy's own build alike. `vite` and `vitest` never run it.
 */

/** The crawlers of search and answer engines, named so that the welcome is explicit. */
const crawlers = [
  "Googlebot",
  "Bingbot",
  "DuckDuckBot",
  "Applebot",
  "Applebot-Extended",
  "Google-Extended",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "Claude-SearchBot",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "CCBot",
  "Amazonbot",
  "Meta-ExternalAgent",
  "MistralAI-User",
  "cohere-ai",
  "DuckAssistBot",
  "YouBot",
  "Bytespider"
]

interface Page {
  readonly path: string
  readonly meta: { readonly kind: string; readonly path: string | undefined; readonly markdown?: string }
  readonly html: string
  readonly head: string
  readonly htmlAttributes: string
  readonly markdown?: string
  readonly sources: ReadonlyArray<string>
}

interface Prerendered {
  readonly origin: string
  readonly themes: ReadonlyArray<{ readonly id: string; readonly name: string; readonly swatch: string }>
  readonly pages: ReadonlyArray<Page>
  readonly llmsTxt: string
  readonly llmsFullTxt: (docPages: ReadonlyArray<{ readonly markdown: string }>) => string
}

/** The newest change among the files and folders a page is written from. */
const lastModified = async (root: string, sources: ReadonlyArray<string>): Promise<Date> => {
  let newest = 0
  const visit = async (path: string): Promise<void> => {
    const info = await stat(path).catch(() => undefined)
    if (info === undefined) return
    if (info.isDirectory()) {
      for (const name of await readdir(path)) await visit(join(path, name))
    } else if (info.mtimeMs > newest) {
      newest = info.mtimeMs
    }
  }
  for (const source of sources) await visit(resolve(root, source))
  return newest === 0 ? new Date() : new Date(newest)
}

const write = async (file: string, content: string): Promise<void> => {
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, content)
}

/** Replaces the one place `pattern` matches, and fails the build if the shell no longer has it. */
const replaceOnce = (html: string, pattern: RegExp, replacement: string, what: string): string => {
  if (!pattern.test(html)) throw new Error(`prerender: the built index.html has no ${what}`)
  return html.replace(pattern, () => replacement)
}

/**
 * Runs before the app's script, on the prerendered markup.
 *
 * - A host that answers an unknown address with `index.html` sends the home
 *   page's markup: empty it, so the not-found page doesn't follow a flash of
 *   the home page.
 * - The markup shows the default theme's name in the header. Write the
 *   visitor's own, so it doesn't change when the app mounts.
 */
const bootScript = (themes: Prerendered["themes"]): string => {
  const names = JSON.stringify(Object.fromEntries(themes.map((theme) => [theme.id, [theme.name, theme.swatch]])))
  return `<script>(function(){try{var a=document.getElementById("app"),p=location.pathname.replace(/\\/+$/,"")||"/";if(a.dataset.path!=="*"&&a.dataset.path!==p){a.textContent="";return}var t=${names}[document.documentElement.dataset.theme],b=a.querySelector(".theme-button");if(!t||!b)return;b.querySelector(".theme-dot").style.setProperty("--swatch",t[1]);for(var n=b.firstChild;n;n=n.nextSibling)if(n.nodeType===3&&n.nodeValue.trim()){n.nodeValue=t[0];break}}catch(e){}})()</script>`
}

export const prerenderPlugin = (): Plugin => {
  let config: ResolvedConfig
  return {
    name: "effectcn-prerender",
    // Builds and `vite preview`, never the dev server or the tests.
    apply: (_, env) => env.command === "build" || env.isPreview === true,
    configResolved(resolved) {
      config = resolved
    },
    // `vite preview` serves the prerendered pages as a static host should:
    // `/components/select` is `components/select/index.html`, and an address
    // with no page is `404.html` with status 404. Without this, Vite answers
    // both with the home page.
    configurePreviewServer(preview) {
      const outDir = resolve(preview.config.root, preview.config.build.outDir)
      preview.middlewares.use((request, response, next) => {
        const path = decodeURIComponent((request.url ?? "/").split("?")[0]!).replace(/\/+$/, "")
        if ((request.method !== "GET" && request.method !== "HEAD") || path === "" || path.includes("..")) return next()
        const file = join(outDir, path)
        if (existsSync(join(file, "index.html"))) {
          request.url = `${path}/index.html`
          return next()
        }
        if (existsSync(file) && statSync(file).isFile()) return next()
        const notFound = join(outDir, "404.html")
        if (!existsSync(notFound)) return next()
        response.statusCode = 404
        response.setHeader("content-type", "text/html; charset=utf-8")
        response.end(request.method === "HEAD" ? undefined : readFileSync(notFound))
      })
    },
    async closeBundle() {
      if (config.build.ssr) return
      const started = Date.now()
      const outDir = resolve(config.root, config.build.outDir)
      const shell = await readFile(join(outDir, "index.html"), "utf8")

      // A Vite server in middleware mode, used only to load the app's modules for Node.
      const server = await createServer({
        root: config.root,
        ...(config.configFile === undefined ? {} : { configFile: config.configFile }),
        mode: config.mode,
        appType: "custom",
        logLevel: "warn",
        server: { middlewareMode: true, hmr: false, ws: false, watch: null },
        optimizeDeps: { noDiscovery: true }
      })
      let result: Prerendered
      try {
        const module = await server.ssrLoadModule("/src/prerender.ts") as { prerender: () => Promise<Prerendered> }
        result = await module.prerender()
      } finally {
        await server.close()
      }

      const boot = bootScript(result.themes)
      const docPages: Array<{ markdown: string }> = []
      const urls: Array<string> = []
      for (const page of result.pages) {
        const notFound = page.path === "/404"
        let html = replaceOnce(shell, /<html[^>]*>/, `<html ${page.htmlAttributes}>`, "<html> tag")
        html = replaceOnce(html, /<title>[^<]*<\/title>/, page.head, "<title>")
        html = replaceOnce(
          html,
          /<div id="app"><\/div>/,
          `<div id="app" data-path="${notFound ? "*" : page.path}">${page.html}</div>${boot}`,
          `<div id="app"></div>`
        )
        const file = notFound ? "404.html" : page.path === "/" ? "index.html" : join(page.path, "index.html")
        await write(join(outDir, file), html)

        const markdown = page.markdown ??
          (page.meta.kind === "doc" ? htmlToMarkdown(page.html, result.origin) : undefined)
        if (markdown !== undefined && page.meta.markdown !== undefined) {
          await write(join(outDir, page.meta.markdown), markdown)
          if (page.meta.kind === "doc") docPages.push({ markdown })
        }
        if (page.meta.path !== undefined) {
          const date = (await lastModified(config.root, page.sources)).toISOString().slice(0, 10)
          urls.push(
            `  <url>\n    <loc>${result.origin}${page.meta.path}</loc>\n    <lastmod>${date}</lastmod>\n  </url>`
          )
        }
      }

      await write(
        join(outDir, "sitemap.xml"),
        `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${
          urls.join("\n")
        }\n</urlset>\n`
      )
      await write(
        join(outDir, "robots.txt"),
        [
          "# effectcn welcomes every crawler, including those of answer engines and language models.",
          `# A Markdown summary of the site for language models: ${result.origin}/llms.txt`,
          "",
          "User-agent: *",
          "Allow: /",
          "",
          ...crawlers.map((name) => `User-agent: ${name}`),
          "Allow: /",
          "",
          `Sitemap: ${result.origin}/sitemap.xml`,
          ""
        ].join("\n")
      )
      await write(join(outDir, "llms.txt"), result.llmsTxt)
      await write(join(outDir, "llms-full.txt"), result.llmsFullTxt(docPages))
      const items = await registryItems(config.root)
      for (const item of items) await write(join(outDir, "r", `${item.name}.json`), `${JSON.stringify(item, null, 2)}\n`)
      await write(join(outDir, "r", "registry.json"), `${JSON.stringify(registryIndex(items), null, 2)}\n`)

      config.logger.info(
        `prerendered ${result.pages.length} pages, ${
          result.pages.filter((page) => page.meta.markdown !== undefined).length
        } Markdown twins, sitemap.xml, robots.txt, llms.txt, llms-full.txt and ${items.length} Registry items in ${Date.now() - started} ms`
      )
    }
  }
}
