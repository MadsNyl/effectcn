import { componentHref, componentsHref, docsHref } from "../routes.ts"
import type { Code } from "./code.ts"
import { manualSteps, type Prose } from "./manual.ts"
import { addCommand } from "./registry.ts"
import { type Showcase, showcases } from "./showcase.ts"
import { absoluteUrl, docs, plain, relatedShowcases, site } from "./site.ts"

/**
 * The site as Markdown, for language models and anything else that reads
 * text: a twin of every component page, `/llms.txt` and `/llms-full.txt`.
 * All of it is written from the Showcases at build time.
 */

/** The names a ui file exports, read from its source. */
export const exportedNames = (source: string): ReadonlyArray<string> =>
  [...source.matchAll(/^export const (\w+)/gm)].map((match) => match[1]!)

/** The import line a consumer writes for a component's file. */
export const usageImport = (showcase: Showcase): string =>
  `import { ${exportedNames(showcase.source.raw).join(", ")} } from "#ui/${showcase.slug}"`

/** A fenced code block, with a fence longer than any run of backticks inside. */
export const fence = (raw: string, lang: string): string => {
  const longest = Math.max(2, ...[...raw.matchAll(/`+/g)].map((match) => match[0].length))
  const marks = "`".repeat(longest + 1)
  return `${marks}${lang === "text" ? "" : lang}\n${raw}\n${marks}`
}

/** A site path as the address of its Markdown twin, where the page has one. */
const markdownUrl = (href: string): string => {
  const [path = "", hash] = href.split("#")
  const twin = /^\/(docs|components)\/[a-z0-9-]+$/.test(path) ? `${path}.md` : path
  return absoluteUrl(`${twin}${hash === undefined ? "" : `#${hash}`}`)
}

/** Prose from `manual.ts` as Markdown. */
const prose = (text: Prose): string =>
  text.map((part) =>
    typeof part === "string" ? part : "code" in part ? `\`${part.code}\`` : `[${part.text}](${markdownUrl(part.href)})`
  ).join("")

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

const kindLabel: Record<Showcase["kind"], string> = {
  component: "Headless component with parts",
  "view-function": "View function",
  module: "Module"
}

/**
 * One component page as Markdown. `level` is the heading level of its title,
 * so the page can stand alone or sit inside a longer document.
 */
export const componentMarkdown = (showcase: Showcase, level = 1): string => {
  const h = (depth: number, text: string): string => `${"#".repeat(level + depth)} ${text}`
  const [hero, ...examples] = showcase.examples
  const related = relatedShowcases(showcase)
  const blocks: Array<string | undefined | false> = [
    h(0, showcase.name),
    showcase.description,
    [
      `- Page: ${absoluteUrl(componentHref(showcase.slug))}`,
      `- Kind: ${kindLabel[showcase.kind]}`,
      `- File: \`src/ui/${showcase.slug}.ts\``,
      `- Built on: \`${showcase.name}\` from \`@effect/ui-kit\``
    ].join("\n"),
    h(1, "Installation"),
    `1. Set up the project once: the packages, Tailwind CSS, the import aliases and \`components.json\`. See [Installation](${markdownUrl(docsHref("installation"))}).\n2. Add the component with the shadcn CLI. It writes the file below to \`src/ui/${showcase.slug}.ts\`, with the files it builds on. The kit owns behaviour, ARIA and data attributes. This file is the look, written with Tailwind classes, and it is yours to change.\n3. Import it.`,
    fence(addCommand("pnpm", showcase.slug), "sh"),
    h(2, "Without the CLI"),
    ...manualSteps(showcase).flatMap((step, index) => [
      [
        `${index + 1}. **${step.title}.** ${prose(step.text)}`,
        ...(step.files ?? []).map((file) => `   - \`${file.path}\`: ${prose(file.text)}`)
      ].join("\n"),
      step.source === true && code(showcase.source)
    ]),
    "Then import it:",
    fence(usageImport(showcase), "ts"),
    hero && h(1, "Usage"),
    hero?.description,
    hero && code(hero.code),
    examples.length > 0 && h(1, "Examples"),
    ...examples.flatMap((example) => [h(2, example.title), example.description, code(example.code)]),
    showcase.parts && h(1, "Anatomy"),
    showcase.parts && "The parts the `view` closure receives. Apply each one to an element of your own.",
    showcase.parts && table(["Part", "Description"], showcase.parts.map((part) => [part.name, part.description]), [0]),
    (showcase.props || showcase.events || showcase.dataAttributes) && h(1, "API reference"),
    showcase.props && h(2, "Props"),
    showcase.props &&
    table(["Prop", "Type", "Description"], showcase.props.map((prop) => [prop.name, prop.type, prop.description]), [0, 1]),
    showcase.events && h(2, "Events"),
    showcase.events && table(["Event", "Description"], showcase.events.map((event) => [event.name, event.description]), [0]),
    showcase.dataAttributes && h(2, "Data attributes"),
    showcase.dataAttributes &&
    table(["Attribute", "Description"], showcase.dataAttributes.map((attribute) => [attribute.name, attribute.description]), [0]),
    related.length > 0 && h(1, "Related components"),
    related.length > 0 &&
    related.map((other) => `- [${other.name}](${absoluteUrl(`${componentHref(other.slug)}.md`)}): ${plain(other.description)}`).join("\n")
  ]
  return blocks.filter((block): block is string => typeof block === "string" && block !== "").join("\n\n") + "\n"
}

const summary = (): string =>
  `effectcn is a component registry for Effect UI: ${showcases.length} components built on the headless @effect/ui-kit and styled with Tailwind CSS, with live examples and themes. It is a registry for the shadcn CLI, not a package: \`${addCommand("pnpm", "<slug>")}\` writes one file per component into \`src/ui/\`, and you own it from then on.`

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
      `- effectcn is a registry for the shadcn CLI, not an npm package. Set the project up once, then \`${addCommand("pnpm", "<slug>")}\` writes \`src/ui/<slug>.ts\` into it, and you own the code from then on. Always use the \`@effectcn/\` prefix: a bare name installs from another registry.`,
      "- Effect UI is in public preview and installs from snapshot builds, so the kit's APIs can change.",
      "- Every page has a Markdown version at the same address with `.md` added."
    ].join("\n"),
    "## Docs",
    docs.map((doc) => `- [${doc.title}](${absoluteUrl(`${docsHref(doc.slug)}.md`)}): ${doc.description}`).join("\n"),
    "## Components",
    showcases.map((showcase) =>
      `- [${showcase.name}](${absoluteUrl(`${componentHref(showcase.slug)}.md`)}): ${plain(showcase.description)} Install: \`${addCommand("pnpm", showcase.slug)}\``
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
    `Source: ${absoluteUrl("/")}. This file holds the docs and all ${showcases.length} components: each one's description, install steps, the full source of its file and the code of every example.`,
    "# Docs",
    ...docPages.map((page) => demote(page.markdown).trimEnd()),
    "# Components",
    ...showcases.map((showcase) => componentMarkdown(showcase, 2).trimEnd())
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
