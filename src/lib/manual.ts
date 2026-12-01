import { componentHref, docsHref } from "../routes.ts"
import { basePackages, itemName } from "./registry.ts"
import type { Showcase } from "./showcase.ts"
import { requiredShowcases } from "./site.ts"

/**
 * Installing a Component file by hand, without the shadcn CLI: the steps a
 * Showcase's Manual tab draws and its Markdown twin writes, from this one
 * source so the two can't drift.
 */

/** A run of prose: plain text, inline code, or a link to a page of the site. */
export type Prose = ReadonlyArray<string | { readonly code: string } | { readonly text: string; readonly href: string }>

export interface ManualStep {
  readonly title: string
  readonly text: Prose
  /** Files to add, each with a line on what it is. */
  readonly files?: ReadonlyArray<{ readonly path: string; readonly text: Prose }>
  /** The step shows the Component file itself. */
  readonly source?: true
}

/** Where the Installation page shows the `cn` helper, for those who add the base by hand. */
export const cnAnchor = "the-cn-helper"

/** What `@effectcn/base` writes, so a project set up by hand gets the same files. */
export const baseFiles: ReadonlyArray<{ readonly path: string; readonly text: Prose }> = [
  { path: "src/lib/cn.ts", text: ["the ", { text: "cn helper", href: `${docsHref("installation")}#${cnAnchor}` }, "."] },
  { path: "src/styles/tokens.css", text: ["the ", { text: "theme tokens", href: `${docsHref("theming")}#tokens` }, "."] },
  { path: "src/styles/themes.css", text: ["the ", { text: "other twelve themes", href: `${docsHref("theming")}#more-themes` }, "."] },
  {
    path: "src/styles/tailwind.css",
    text: [
      "replace yours with the ",
      { text: "Tailwind mapping", href: `${docsHref("theming")}#tailwind-mapping` },
      ": it imports Tailwind and both files, adds the dark variant and maps the tokens to colours."
    ]
  }
]

/** The base, as a step of its own: once per project, the files and package the CLI's first `add` brings. */
export const baseStep: ManualStep = {
  title: "Add the base",
  text: [
    "Once per project, what ",
    { code: itemName("base") },
    " installs with the CLI: run ",
    { code: `pnpm add ${basePackages.join(" ")}` },
    ", then add these files."
  ],
  files: baseFiles
}

/** Every step that installs `showcase`'s Component file by hand. */
export const manualSteps = (showcase: Showcase): ReadonlyArray<ManualStep> => {
  const requires = requiredShowcases(showcase)
  return [
    {
      title: "Set up the project",
      text: [
        "Once per project: create the app, then add the compiler options, Tailwind CSS and the import aliases, as ",
        { text: "Installation", href: docsHref("installation") },
        " shows. ",
        { code: "components.json" },
        " is only for the CLI."
      ]
    },
    baseStep,
    ...(requires.length > 0
      ? [{
        title: "Copy the Component files it builds on",
        text: ["This file imports them from ", { code: "#ui" }, ":"],
        files: requires.map((other) => ({ path: `src/ui/${other.slug}.ts`, text: [{ text: other.name, href: componentHref(other.slug) }] }))
      }]
      : []),
    {
      title: "Copy the component into your project",
      text: [
        "Save it as ",
        { code: `src/ui/${showcase.slug}.ts` },
        ". The kit owns behaviour, ARIA and data attributes. This file is the look, written with Tailwind classes, and it is yours to change."
      ],
      source: true
    }
  ]
}
