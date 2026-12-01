import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { CodeBlock } from "../components/CodeBlock.ts"
import { Example } from "../components/Example.ts"
import { buttonVariants } from "#ui/button"
import { Icon } from "../components/Icon.ts"
import { plainCode } from "../lib/code.ts"
import { usageImport } from "../lib/markdown.ts"
import { type ComponentEntry, findEntry, registry, sourceUrl } from "../lib/registry.ts"
import { plain, relatedEntries } from "../lib/site.ts"
import { componentHref, docsHref } from "../routes.ts"

const kindLabel: Record<ComponentEntry["kind"], string> = {
  component: "Headless component",
  "view-function": "View function",
  module: "Module"
}

/** Text with `backticks` drawn as inline code. */
const Inline = <M>(h: Html.H<M>, text: string) =>
  text.split("`").map((part, index) => (index % 2 === 1 ? h.code.children(part) : part))

const Table = <M>(
  h: Html.H<M>,
  head: ReadonlyArray<string>,
  rows: ReadonlyArray<ReadonlyArray<string>>
) =>
  h.div.class("table-wrap").children(
    h.table.class("table").children(
      h.thead.children(h.tr.children(...head.map((cell) => h.th.children(cell)))),
      h.tbody.children(
        ...rows.map((row) =>
          h.tr.children(
            ...row.map((cell, index) =>
              h.td.children(index === 0 || (head[index] === "Type") ? h.code.children(cell.replaceAll("`", "")) : Inline(h, cell))
            )
          )
        )
      )
    )
  )

export const ComponentPage = Html.component({
  name: "ComponentPage",
  props: Schema.Struct({ slug: Schema.String }),
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) => {
    const entry = findEntry(h.props.slug)
    if (entry === undefined) {
      return h.article.class("page").children(
        h.h1.children("Component not found"),
        h.p.class("lead").children(`There is no component called "${h.props.slug}".`)
      )
    }
    const index = registry.indexOf(entry)
    const previous = registry[index - 1]
    const next = registry[index + 1]
    const [hero, ...examples] = entry.examples
    const usage = plainCode(usageImport(entry), "ts")
    const related = relatedEntries(entry)
    const sections: Array<readonly [string, string]> = [
      ["installation", "Installation"],
      ["usage", "Usage"],
      ...(examples.length > 0 ? [["examples", "Examples"] as const] : []),
      ...(entry.parts ? [["anatomy", "Anatomy"] as const] : []),
      ...(entry.props || entry.events || entry.dataAttributes ? [["api", "API reference"] as const] : []),
      ...(related.length > 0 ? [["related", "Related components"] as const] : [])
    ]
    return h.div.class("page-grid").children(
      h.article.class("page").children(
        h.header.class("page-header").children(
          h.div.class("page-kicker").children(
            h.span.class("badge").children(kindLabel[entry.kind]),
            h.a.class("page-source").attrs({ href: sourceUrl(entry), target: "_blank", rel: "noreferrer" })
              .children("Source", Icon(h, "external"))
          ),
          h.h1.children(entry.name),
          h.p.class("lead").children(Inline(h, entry.description))
        ),
        hero && Example(h, {
          key: `${entry.slug}/${hero.id}`,
          props: { code: hero.code, layout: hero.layout },
          slots: { preview: hero.render(h) }
        }),
        h.h2.id("installation").children("Installation"),
        h.ol.class("steps").children(
          h.li.children(
            h.h3.children("Set up the project"),
            h.p.children(
              "Once per project: the packages, Tailwind CSS, the theme tokens and the ",
              h.code.children("cn"),
              " helper. Follow ",
              h.a.attr("href", docsHref("installation")).children("Installation"),
              "."
            )
          ),
          h.li.children(
            h.h3.children("Copy the component into your project"),
            h.p.children(
              "The kit owns behaviour, ARIA and data attributes. This file is the look, written with Tailwind classes, and it is yours to change."
            ),
            CodeBlock(h, {
              key: "source",
              props: { code: entry.source, title: `src/ui/${entry.slug}.ts`, collapsible: true }
            })
          ),
          h.li.children(
            h.h3.children("Import it"),
            CodeBlock(h, { key: "usage", props: { code: usage } })
          )
        ),
        h.h2.id("usage").children("Usage"),
        hero && CodeBlock(h, {
          key: "usage-example",
          props: { code: hero.code, title: `${hero.title}.ts`, collapsible: true }
        }),
        examples.length > 0 && h.h2.id("examples").children("Examples"),
        ...examples.map((example) =>
          h.section.class("example-section").children(
            h.h3.id(example.id).children(example.title),
            example.description !== undefined && h.p.children(Inline(h, example.description)),
            Example(h, {
              key: `${entry.slug}/${example.id}`,
              props: { code: example.code, layout: example.layout },
              slots: { preview: example.render(h) }
            })
          )
        ),
        entry.parts && h.h2.id("anatomy").children("Anatomy"),
        entry.parts && h.p.children(
          "The parts the ",
          h.code.children("view"),
          " closure receives. Apply each one to an element of your own."
        ),
        entry.parts && Table(h, ["Part", "Description"], entry.parts.map((part) => [part.name, part.description])),
        (entry.props || entry.events || entry.dataAttributes) && h.h2.id("api").children("API reference"),
        entry.props && h.h3.children("Props"),
        entry.props &&
          Table(h, ["Prop", "Type", "Description"], entry.props.map((prop) => [prop.name, prop.type, prop.description])),
        entry.events && h.h3.children("Events"),
        entry.events && Table(h, ["Event", "Description"], entry.events.map((event) => [event.name, event.description])),
        entry.dataAttributes && h.h3.children("Data attributes"),
        entry.dataAttributes &&
          Table(h, ["Attribute", "Description"], entry.dataAttributes.map((attribute) => [attribute.name, attribute.description])),
        related.length > 0 && h.h2.id("related").children("Related components"),
        related.length > 0 && h.p.children(`The components this page's file and examples import.`),
        related.length > 0 && h.ul.class("list").children(
          ...related.map((other) =>
            h.li.children(
              h.a.attr("href", componentHref(other.slug)).children(other.name),
              `: ${plain(other.description)}`
            )
          )
        ),
        h.nav.class("pager").attr("aria-label", "Components").children(
          previous
            ? h.a.class(buttonVariants({ variant: "outline", size: "sm" })).attr("href", componentHref(previous.slug))
              .children(Icon(h, "arrowLeft"), previous.name)
            : h.span,
          next
            ? h.a.class(buttonVariants({ variant: "outline", size: "sm" })).attr("href", componentHref(next.slug))
              .children(next.name, Icon(h, "arrowRight"))
            : h.span
        )
      ),
      h.aside.class("toc").children(
        h.p.class("toc-title").children("On this page"),
        h.ul.children(
          ...sections.map(([id, label]) =>
            h.li.children(
              h.a.attr("href", `#${id}`).children(label),
              id === "examples" && h.ul.children(
                ...examples.map((example) => h.li.children(h.a.attr("href", `#${example.id}`).children(example.title)))
              )
            )
          )
        )
      )
    )
  }
})
