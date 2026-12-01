import { Window } from "happy-dom"

/**
 * Turns a prerendered docs page into Markdown. The docs are written as views,
 * not as data, so their Markdown twin is read back from the markup the
 * server rendered: headings, paragraphs, lists, numbered steps, code blocks,
 * tables and the theme cards.
 */

interface El {
  readonly tagName: string
  readonly childNodes: ArrayLike<Node_>
  readonly children: ArrayLike<El>
  readonly textContent: string | null
  readonly classList: { contains(name: string): boolean }
  getAttribute(name: string): string | null
  querySelector(selector: string): El | null
  querySelectorAll(selector: string): ArrayLike<El>
}
type Node_ = { readonly nodeType: number; readonly textContent: string | null }

const fence = (raw: string, lang: string): string => {
  const longest = Math.max(2, ...[...raw.matchAll(/`+/g)].map((match) => match[0].length))
  const marks = "`".repeat(longest + 1)
  return `${marks}${lang === "text" ? "" : lang}\n${raw}\n${marks}`
}

export const htmlToMarkdown = (html: string, origin: string): string => {
  const window = new Window()
  const document = window.document
  document.body.innerHTML = html
  const article = document.querySelector("article") as unknown as El | null
  if (article === null) throw new Error("prerender: a docs page has no <article>")

  /** Site links point at the Markdown twin where the page has one. */
  const href = (value: string): string => {
    if (!value.startsWith("/")) return value
    const [path = "", hash] = value.split("#")
    const twin = /^\/(docs|components)\/[a-z0-9-]+$/.test(path) ? `${path}.md` : path
    return `${origin}${twin}${hash === undefined ? "" : `#${hash}`}`
  }

  const inline = (node: Node_): string => {
    if (node.nodeType === 3) return (node.textContent ?? "").replace(/\s+/g, " ")
    if (node.nodeType !== 1) return ""
    const element = node as unknown as El
    const inner = (): string => Array.from(element.childNodes).map(inline).join("")
    switch (element.tagName) {
      case "CODE":
        return `\`${element.textContent ?? ""}\``
      case "A":
        return `[${inner().trim()}](${href(element.getAttribute("href") ?? "")})`
      case "STRONG":
      case "B":
        return `**${inner().trim()}**`
      case "EM":
        return `*${inner().trim()}*`
      case "BR":
        return "\n"
      case "SVG":
      case "svg":
      case "BUTTON":
        return ""
      default:
        return inner()
    }
  }
  const text = (element: El): string => Array.from(element.childNodes).map(inline).join("").trim()

  const codeBlock = (figure: El): Array<string> => {
    const title = figure.querySelector("figcaption")?.textContent?.trim()
    const pre = figure.querySelector("pre")
    const raw = (pre?.textContent ?? "").replace(/\n+$/, "")
    const lang = pre?.getAttribute("data-lang") ?? "text"
    return [...(title ? [`\`${title}\``] : []), fence(raw, lang === "typescript" ? "ts" : lang === "bash" ? "sh" : lang)]
  }

  const table = (element: El): string => {
    const rows = Array.from(element.querySelectorAll("tr")).map((row) =>
      Array.from(row.children).map((cell) => text(cell).replaceAll("|", "\\|"))
    )
    const [head = [], ...body] = rows
    return [head, head.map(() => "---"), ...body].map((row) => `| ${row.join(" | ")} |`).join("\n")
  }

  const blocks = (element: El, depth: number): Array<string> =>
    Array.from(element.children).flatMap((child): Array<string> => {
      const tag = child.tagName
      if (/^H[1-6]$/.test(tag)) return [`${"#".repeat(Math.min(6, Number(tag[1]) + depth))} ${text(child)}`]
      if (tag === "P") return [text(child)]
      if (tag === "FIGURE") return codeBlock(child)
      if (tag === "TABLE") return [table(child)]
      if (tag === "UL") return [Array.from(child.children).map((item) => `- ${text(item)}`).join("\n")]
      if (tag === "OL" && child.classList.contains("steps")) {
        // A numbered step is a heading with paragraphs and code under it.
        return Array.from(child.children).flatMap((item, index) => {
          const [heading, ...rest] = blocks(item, depth)
          return [(heading ?? "").replace(/^(#+) /, `$1 ${index + 1}. `), ...rest]
        })
      }
      if (tag === "OL") return [Array.from(child.children).map((item, index) => `${index + 1}. ${text(item)}`).join("\n")]
      if (child.classList.contains("theme-grid")) {
        const names = [...new Set(Array.from(child.querySelectorAll("strong")).map((name) => name.textContent ?? ""))]
        return [names.map((name) => `- ${name} (light and dark)`).join("\n")]
      }
      if (child.classList.contains("hero-actions")) {
        return [Array.from(child.querySelectorAll("a")).map((link) => `- ${inline(link as unknown as Node_)}`).join("\n")]
      }
      if (tag === "BUTTON" || tag === "SVG" || tag === "svg" || tag === "NAV") return []
      return blocks(child, depth)
    })

  const markdown = blocks(article, 0).filter((block) => block.trim() !== "").join("\n\n") + "\n"
  window.close()
  return markdown
}
