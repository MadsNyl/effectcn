import { componentHref, componentsHref, docsHref } from "../routes.ts"
import type { Code } from "./code.ts"
import { type ComponentEntry, registry } from "./registry.ts"
import { absoluteUrl, docs, plain, relatedEntries, site } from "./site.ts"

/**
 * The site as Markdown, for language models and anything else that reads
 * text: a twin of every component page, `/llms.txt` and `/llms-full.txt`.
 * All of it is written from the registry at build time.
 */

/** The names a ui file exports, read from its source. */
export const exportedNames = (source: string): ReadonlyArray<string> =>
  [...source.matchAll(/^export const (\w+)/gm)].map((match) => match[1]!)

/** The import line a consumer writes for a component's file. */
export const usageImport = (entry: ComponentEntry): string =>
  `import { ${exportedNames(entry.source.raw).join(", ")} } from "#ui/${entry.slug}"`

/** A fenced code block, with a fence longer than any run of backticks inside. */
export const fence = (raw: string, lang: string): string => {
  const longest = Math.max(2, ...[...raw.matchAll(/`+/g)].map((match) => match[0].length))
  const marks = "`".repeat(longest + 1)
  return `${marks}${lang === "text" ? "" : lang}\n${raw}\n${marks}`
}

const code = (value: Code): string => fence(value.raw, value.lang === "typescript" ? "ts" : value.lang)

const cell = (text: string): string => text.replaceAll("|", "\\|").replaceAll("\n", " ")

const table = (head: ReadonlyArray<string>, rows: ReadonlyArray<ReadonlyArray<string>>, codeColumns: ReadonlyArray<number>): string =>
  [
    `| ${head.join(" | ")} |`,
    `| ${head.map(() => "---").join(" | ")} |`,
    ...rows.map((row) =>
      `| ${row.map((value, index) => (codeColumns.includes(index) ? `\`${cell(plain(value))}\`` : cell(value))).join(" | ")} |`
    )
  ].join("\n")

const kindLabel: Record<ComponentEntry["kind"], string> = {
  component: "Headless component with parts",
  "view-function": "View function",
  module: "Module"
}

/**
 * One component page as Markdown. `level` is the heading level of its title,
 * so the page can stand alone or sit inside a longer document.
 */
export const componentMarkdown = (entry: ComponentEntry, level = 1): string => {
  const h = (depth: number, text: string): string => `${"#".repeat(level + depth)} ${text}`
  const [hero, ...examples] = entry.examples
  const related = relatedEntries(entry)
  const blocks: Array<string | undefined | false> = [
    h(0, entry.name),
    entry.description,
    [
      `- Page: ${absoluteUrl(componentHref(entry.slug))}`,
      `- Kind: ${kindLabel[entry.kind]}`,
      `- File: \`src/ui/${entry.slug}.ts\``,
      `- Built on: \`${entry.name}\` from \`@effect/ui-kit\``
    ].join("\n"),
    h(1, "Installation"),
    `1. Set up the project once: the packages, Tailwind CSS, the theme tokens and the \`cn\` helper. See [Installation](${absoluteUrl(`${docsHref("installation")}.md`)}).\n2. Copy the file below to \`src/ui/${entry.slug}.ts\`. The kit owns behaviour, ARIA and data attributes. This file is the look, written with Tailwind classes, and it is yours to change.\n3. Import it.`,
    `\`src/ui/${entry.slug}.ts\``,
    code(entry.source),
    fence(usageImport(entry), "ts"),
    hero && h(1, "Usage"),
    hero?.description,
    hero && code(hero.code),
    examples.length > 0 && h(1, "Examples"),
    ...examples.flatMap((example) => [h(2, example.title), example.description, code(example.code)]),
    entry.parts && h(1, "Anatomy"),
    entry.parts && "The parts the `view` closure receives. Apply each one to an element of your own.",
    entry.parts && table(["Part", "Description"], entry.parts.map((part) => [part.name, part.description]), [0]),
    (entry.props || entry.events || entry.dataAttributes) && h(1, "API reference"),
    entry.props && h(2, "Props"),
    entry.props &&
    table(["Prop", "Type", "Description"], entry.props.map((prop) => [prop.name, prop.type, prop.description]), [0, 1]),
    entry.events && h(2, "Events"),
    entry.events && table(["Event", "Description"], entry.events.map((event) => [event.name, event.description]), [0]),
    entry.dataAttributes && h(2, "Data attributes"),
    entry.dataAttributes &&
    table(["Attribute", "Description"], entry.dataAttributes.map((attribute) => [attribute.name, attribute.description]), [0]),
    related.length > 0 && h(1, "Related components"),
    related.length > 0 &&
    related.map((other) => `- [${other.name}](${absoluteUrl(`${componentHref(other.slug)}.md`)}): ${plain(other.description)}`).join("\n")
  ]
  return blocks.filter((block): block is string => typeof block === "string" && block !== "").join("\n\n") + "\n"
}

const summary = (): string =>
  `effectcn is a copy-the-code component library for Effect UI: ${registry.length} components built on the headless @effect/ui-kit and styled with Tailwind CSS, with live examples, themes and manual install steps. It is not a package: you copy one file per component into \`src/ui/\` and own it from then on.`

/** `/llms.txt`, in the llmstxt.org format: a title, a summary and sections of links. */
export const llmsTxt = (): string =>
  [
    `# ${site.name}`,
    `> ${summary()}`,
    [
      "Things to know when answering questions about effectcn:",
      "",
      "- Effect UI (`@effect/ui`) is a frontend framework for Effect. A component is Schemas for its props, Model and messages, and pure `init`, `update` and `view` functions.",
      "- `@effect/ui-kit` is its headless component library. It owns behaviour, keyboard handling, ARIA and data attributes, and draws nothing.",
      "- effectcn is the styled layer: one TypeScript file per component, written with Tailwind CSS v4 classes that read a small set of theme tokens.",
      "- There is no command-line installer and no npm package. Installation is manual: set up the project once, then copy `src/ui/<slug>.ts` from the component's page.",
      "- Effect UI is in public preview and installs from snapshot builds, so the kit's APIs can change.",
      "- Every page has a Markdown version at the same address with `.md` added."
    ].join("\n"),
    "## Docs",
    docs.map((doc) => `- [${doc.title}](${absoluteUrl(`${docsHref(doc.slug)}.md`)}): ${doc.description}`).join("\n"),
    "## Components",
    registry.map((entry) =>
      `- [${entry.name}](${absoluteUrl(`${componentHref(entry.slug)}.md`)}): ${plain(entry.description)}`
    ).join("\n"),
    "## Optional",
    [
      `- [Everything in one file](${absoluteUrl("/llms-full.txt")}): the docs and every component's description, install steps, source and example code.`,
      `- [Component index](${absoluteUrl(componentsHref)}): the list of components as a web page.`,
      `- [Sitemap](${absoluteUrl("/sitemap.xml")}): every page with its last change.`
    ].join("\n")
  ].join("\n\n") + "\n"

/** `/llms-full.txt`: the docs and every component in one Markdown document. */
export const llmsFullTxt = (docPages: ReadonlyArray<{ readonly markdown: string }>): string =>
  [
    `# ${site.name}`,
    `> ${summary()}`,
    `Source: ${absoluteUrl("/")}. This file holds the docs and all ${registry.length} components: each one's description, install steps, the full source of its file and the code of every example.`,
    "# Docs",
    ...docPages.map((page) => demote(page.markdown).trimEnd()),
    "# Components",
    ...registry.map((entry) => componentMarkdown(entry, 2).trimEnd())
  ].join("\n\n") + "\n"

/** Pushes every heading one level down, leaving fenced code alone. */
const demote = (markdown: string): string => {
  let fenceMarks: string | undefined
  return markdown.split("\n").map((line) => {
    const marks = /^(`{3,})/.exec(line)?.[1]
    if (marks !== undefined) {
      if (fenceMarks === undefined) fenceMarks = marks
      else if (marks.length >= fenceMarks.length && line.trim() === marks) fenceMarks = undefined
      return line
    }
    return fenceMarks === undefined && /^#{1,5} /.test(line) ? `#${line}` : line
  }).join("\n")
}
