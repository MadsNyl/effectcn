import { Head } from "@effect/ui"
import { HtmlHead } from "@effect/ui/html"
import { type AppRoute, componentHref, componentsHref, docsHref, homeHref } from "../routes.ts"
import { componentDependencies, origin } from "./registry.ts"
import { type Showcase, findShowcase, showcases } from "./showcase.ts"

/**
 * What search engines and answer engines read about each page: the title,
 * the description, the canonical URL, the social tags and the structured
 * data. The root component returns `headEntries(route)` from its `head`, so
 * the prerendered HTML and a client navigation carry the same tags.
 */
export const site = {
  name: "effectcn",
  origin,
  title: "effectcn: Tailwind CSS components for Effect UI",
  tagline: "Tailwind CSS components for Effect UI",
  image: { path: "/social-card.png", width: 2400, height: 1260, alt: "effectcn: Tailwind CSS components for Effect UI" }
} as const

/** The docs pages, in sidebar order, with the description each one is listed under. */
export const docs = [
  {
    slug: "introduction",
    title: "Introduction",
    headTitle: "Introduction: what effectcn is",
    description:
      "What effectcn is: Tailwind CSS components for Effect UI, built on the headless @effect/ui-kit and installed with the shadcn CLI. What it gives you and how you own the code."
  },
  {
    slug: "installation",
    title: "Installation",
    headTitle: "Installation with Vite and Tailwind CSS",
    description:
      "Set up an Effect UI app with Vite and Tailwind CSS, point the shadcn CLI at the effectcn registry, and add your first component."
  },
  {
    slug: "theming",
    title: "Theming",
    headTitle: "Theming: tokens, themes and dark mode",
    description:
      "How effectcn themes work: CSS custom properties for colour, radius and shadow, sixteen themes with light and dark modes, and the Tailwind CSS mapping."
  }
] as const

export const absoluteUrl = (path: string): string => `${site.origin}${path === "/" ? "/" : path}`

/** Text with the `backticks` of inline code removed, for places that take plain text. */
export const plain = (text: string): string => text.replaceAll("`", "")

const kindNoun: Record<Showcase["kind"], string> = {
  component: "component",
  "view-function": "component",
  module: "module"
}

/** The site in one sentence, short enough for a search result. */
export const siteDescription = (): string =>
  `${showcases.length} Tailwind CSS components for Effect UI, built on @effect/ui-kit, that you install as source and own. Live examples and 16 themes.`

/** The kit's name in words: `AlertDialog` is "Alert Dialog", `OTPField` is "OTP Field". */
export const spacedName = (showcase: Showcase): string =>
  showcase.name.replace(/([a-z])([A-Z])/g, "$1 $2").replace(/([A-Z]+)([A-Z][a-z])/g, "$1 $2")

export const componentTitle = (showcase: Showcase): string =>
  `${spacedName(showcase)} ${kindNoun[showcase.kind]} for Effect UI and Tailwind CSS`

export const componentDescription = (showcase: Showcase): string =>
  `${plain(showcase.description)} A Tailwind CSS ${kindNoun[showcase.kind]} for Effect UI, yours to own, with ${showcase.examples.length} live examples.`

/** The Component files `showcase`'s file imports, as their Showcases: what it needs installed beside it. */
export const requiredShowcases = (showcase: Showcase): ReadonlyArray<Showcase> =>
  componentDependencies(showcase.source.raw).components.flatMap((slug) => findShowcase(slug) ?? [])

/** The other components this page's file and examples import, in name order. */
export const relatedShowcases = (showcase: Showcase): ReadonlyArray<Showcase> => {
  const slugs = new Set(
    [showcase.source, ...showcase.examples.map((example) => example.code)].flatMap((code) => componentDependencies(code.raw).components)
  )
  slugs.delete(showcase.slug)
  return showcases.filter((other) => slugs.has(other.slug))
}

export interface PageMeta {
  /** The whole `<title>`. */
  readonly title: string
  readonly description: string
  /** The path of the canonical URL, or `undefined` for a page that isn't one, such as a 404. */
  readonly path: string | undefined
  /** The path of the page's Markdown twin. */
  readonly markdown?: string
  readonly kind: "home" | "index" | "component" | "doc" | "notFound"
  /** `[name, path]` from the home page down to this page. */
  readonly breadcrumbs: ReadonlyArray<readonly [name: string, path: string]>
}

const notFound: PageMeta = {
  title: `Page not found · ${site.name}`,
  description: "There is no page at this address.",
  path: undefined,
  kind: "notFound",
  breadcrumbs: []
}

export const pageMeta = (route: AppRoute): PageMeta => {
  switch (route._tag) {
    case "Home":
      return { title: site.title, description: siteDescription(), path: homeHref, kind: "home", breadcrumbs: [] }
    case "Components":
      return {
        title: `Effect UI components with Tailwind CSS · ${site.name}`,
        description: `All ${showcases.length} effectcn components for Effect UI, from Accordion to Virtual List, each with live examples, the Tailwind CSS source you install and an API reference.`,
        path: componentsHref,
        kind: "index",
        breadcrumbs: [[site.name, homeHref], ["Components", componentsHref]]
      }
    case "Component": {
      const showcase = findShowcase(route.params.slug)
      if (showcase === undefined) return notFound
      const path = componentHref(showcase.slug)
      return {
        title: `${componentTitle(showcase)} · ${site.name}`,
        description: componentDescription(showcase),
        path,
        markdown: `${path}.md`,
        kind: "component",
        breadcrumbs: [[site.name, homeHref], ["Components", componentsHref], [showcase.name, path]]
      }
    }
    case "Docs": {
      const doc = docs.find((doc) => doc.slug === route.params.slug)
      if (doc === undefined) return notFound
      const path = docsHref(doc.slug)
      return {
        title: `${doc.headTitle} · ${site.name}`,
        description: doc.description,
        path,
        markdown: `${path}.md`,
        kind: "doc",
        breadcrumbs: [[site.name, homeHref], ["Docs", docsHref(docs[0].slug)], [doc.title, path]]
      }
    }
    case "NotFound":
      return notFound
  }
}

const websiteId = `${site.origin}/#website`
const organizationId = `${site.origin}/#organization`

/** The site, for the pages that say they are part of it. The home page describes it in full. */
const websiteNode = { "@type": "WebSite", "@id": websiteId, name: site.name, url: `${site.origin}/` }

/** The schema.org graph of a page. Every field describes something the page shows. */
const structuredData = (route: AppRoute, meta: PageMeta): ReadonlyArray<object> => {
  if (meta.path === undefined) return []
  const url = absoluteUrl(meta.path)
  const breadcrumbs = meta.breadcrumbs.length === 0 ? [] : [{
    "@type": "BreadcrumbList",
    "@id": `${url}#breadcrumb`,
    itemListElement: meta.breadcrumbs.map(([name, path], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: absoluteUrl(path)
    }))
  }]
  switch (meta.kind) {
    case "home":
      return [
        {
          "@type": "WebSite",
          "@id": websiteId,
          url: absoluteUrl(homeHref),
          name: site.name,
          description: meta.description,
          inLanguage: "en",
          publisher: { "@id": organizationId }
        },
        {
          "@type": "Organization",
          "@id": organizationId,
          name: site.name,
          url: absoluteUrl(homeHref),
          logo: absoluteUrl("/icon-512.png")
        },
        {
          "@type": "SoftwareSourceCode",
          "@id": `${site.origin}/#software`,
          name: site.name,
          description: meta.description,
          url: absoluteUrl(homeHref),
          programmingLanguage: "TypeScript",
          runtimePlatform: "Web browser",
          keywords: ["Effect UI", "@effect/ui", "@effect/ui-kit", "Tailwind CSS", "UI components"],
          isAccessibleForFree: true
        }
      ]
    case "index":
      return [
        {
          "@type": "CollectionPage",
          "@id": url,
          url,
          name: "Components",
          description: meta.description,
          inLanguage: "en",
          isPartOf: { "@id": websiteId },
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: showcases.length,
            itemListElement: showcases.map((showcase, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: showcase.name,
              url: absoluteUrl(componentHref(showcase.slug))
            }))
          }
        },
        websiteNode,
        ...breadcrumbs
      ]
    case "component":
    case "doc": {
      const showcase = route._tag === "Component" ? findShowcase(route.params.slug) : undefined
      return [
        {
          "@type": "TechArticle",
          "@id": `${url}#article`,
          headline: showcase === undefined ? meta.breadcrumbs.at(-1)![0] : componentTitle(showcase),
          name: meta.title,
          description: meta.description,
          url,
          mainEntityOfPage: url,
          inLanguage: "en",
          image: absoluteUrl(site.image.path),
          isPartOf: { "@id": websiteId },
          author: { "@id": organizationId },
          publisher: { "@id": organizationId },
          ...(showcase === undefined ? {} : {
            articleSection: "Components",
            about: {
              "@type": "SoftwareSourceCode",
              name: showcase.name,
              description: plain(showcase.description),
              programmingLanguage: "TypeScript",
              codeSampleType: "full solution"
            }
          })
        },
        websiteNode,
        { "@type": "Organization", "@id": organizationId, name: site.name, url: absoluteUrl(homeHref) },
        ...breadcrumbs
      ]
    }
    case "notFound":
      return []
  }
}

/** The head of the page at `route`. */
export const headEntries = (route: AppRoute): ReadonlyArray<HtmlHead.Entry> => {
  const meta = pageMeta(route)
  const image = absoluteUrl(site.image.path)
  const graph = structuredData(route, meta)
  return [
    Head.title(meta.title),
    HtmlHead.lang("en"),
    HtmlHead.meta({ name: "description", content: meta.description }),
    HtmlHead.meta({ name: "robots", content: meta.path === undefined ? "noindex" : "index, follow, max-image-preview:large" }),
    ...(meta.path === undefined ? [] : [
      HtmlHead.link({ rel: "canonical", href: absoluteUrl(meta.path) }),
      HtmlHead.meta({ property: "og:url", content: absoluteUrl(meta.path) })
    ]),
    ...(meta.markdown === undefined ? [] : [
      HtmlHead.link({ rel: "alternate", type: "text/markdown", href: absoluteUrl(meta.markdown), key: "markdown" })
    ]),
    HtmlHead.meta({ property: "og:type", content: meta.kind === "component" || meta.kind === "doc" ? "article" : "website" }),
    HtmlHead.meta({ property: "og:site_name", content: site.name }),
    HtmlHead.meta({ property: "og:locale", content: "en_US" }),
    HtmlHead.meta({ property: "og:title", content: meta.title }),
    HtmlHead.meta({ property: "og:description", content: meta.description }),
    HtmlHead.meta({ property: "og:image", content: image }),
    HtmlHead.meta({ property: "og:image:type", content: "image/png" }),
    HtmlHead.meta({ property: "og:image:width", content: String(site.image.width) }),
    HtmlHead.meta({ property: "og:image:height", content: String(site.image.height) }),
    HtmlHead.meta({ property: "og:image:alt", content: site.image.alt }),
    HtmlHead.meta({ name: "twitter:card", content: "summary_large_image" }),
    HtmlHead.meta({ name: "twitter:title", content: meta.title }),
    HtmlHead.meta({ name: "twitter:description", content: meta.description }),
    HtmlHead.meta({ name: "twitter:image", content: image }),
    HtmlHead.meta({ name: "twitter:image:alt", content: site.image.alt }),
    ...(graph.length === 0 ? [] : [
      HtmlHead.jsonLd({ "@context": "https://schema.org", "@graph": graph } as object, { key: "structured-data" })
    ])
  ]
}
