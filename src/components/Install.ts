import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { plainCode } from "../lib/code.ts"
import { manualSteps, type Prose } from "../lib/manual.ts"
import { addCommand, packageManagers } from "../lib/registry.ts"
import type { Showcase } from "../lib/showcase.ts"
import { docsHref } from "../routes.ts"
import { CodeBlock } from "./CodeBlock.ts"

const Method = Schema.Literals(["cli", "manual"])
const Manager = Schema.Literals(packageManagers)

export const InstallMessage = UiSchema.TaggedEnum({
  ClickedMethodTab: { method: Method },
  ClickedManagerTab: { manager: Manager }
})

const methods = [["cli", "CLI"], ["manual", "Manual"]] as const

const ShowcaseProp = Schema.declare((value: unknown): value is Showcase =>
  typeof value === "object" && value !== null && "slug" in value && "source" in value
)

/** Prose from `src/lib/manual.ts` as markup. */
export const ProseView = <M>(h: Html.H<M>, text: Prose) =>
  text.map((part) =>
    typeof part === "string"
      ? part
      : "code" in part
      ? h.code.children(part.code)
      : h.a.attr("href", part.href).children(part.text)
  )

/**
 * A Showcase's installation: a CLI tab with the `shadcn add` command for a
 * chosen package manager, and a Manual tab with the steps of `manualSteps`:
 * the base, the Component files it builds on, and the file itself. Both are
 * in the page from the start, so a reader that runs no JavaScript gets them too.
 */
export const Install = Html.component({
  name: "Install",
  props: Schema.Struct({ showcase: ShowcaseProp }),
  model: Schema.Struct({ method: Method, manager: Manager }),
  message: InstallMessage
}).make({
  init: () => ({ method: "cli" as const, manager: "pnpm" as const }),
  update: {
    ClickedMethodTab: ($, { method }) => $.evolve({ method }),
    ClickedManagerTab: ($, { manager }) => $.evolve({ manager })
  },
  view: (h, model) => {
    const { showcase } = h.props
    return h.div.class("install").children(
      h.div.class("example-tabs").attrs({ role: "tablist", "aria-label": "Installation method" }).children(
        ...methods.map(([method, label]) =>
          h.button.class("example-tab").attrs({
            type: "button",
            role: "tab",
            id: `install-${method}-tab`,
            "aria-controls": `install-${method}`,
            "aria-selected": model.method === method ? "true" : "false"
          }).on("click", InstallMessage.ClickedMethodTab({ method })).children(label)
        )
      ),
      h.div.class("install-panel").attrs({
        id: "install-cli",
        role: "tabpanel",
        "aria-labelledby": "install-cli-tab",
        hidden: model.method === "cli" ? undefined : ""
      }).children(
        h.p.children(
          "Once the project is set up (see ",
          h.a.attr("href", docsHref("installation")).children("Installation"),
          "), add the component and every Component file it builds on:"
        ),
        h.div.class("install-managers").attrs({ role: "tablist", "aria-label": "Package manager" }).children(
          ...packageManagers.map((manager) =>
            h.button.class("install-manager").attrs({
              type: "button",
              role: "tab",
              "aria-selected": model.manager === manager ? "true" : "false"
            }).on("click", InstallMessage.ClickedManagerTab({ manager })).children(manager)
          )
        ),
        CodeBlock(h, { key: `cli-${model.manager}`, props: { code: plainCode(addCommand(model.manager, showcase.slug)) } })
      ),
      h.div.class("install-panel").attrs({
        id: "install-manual",
        role: "tabpanel",
        "aria-labelledby": "install-manual-tab",
        hidden: model.method === "manual" ? undefined : ""
      }).children(
        h.ol.class("steps").children(
          ...manualSteps(showcase).map((step) =>
            h.li.children(
              h.h3.children(step.title),
              h.p.children(...ProseView(h, step.text)),
              step.files && h.ul.class("list").children(
                ...step.files.map((file) => h.li.children(h.code.children(file.path), ": ", ...ProseView(h, file.text)))
              ),
              step.source && CodeBlock(h, {
                key: "source",
                props: { code: showcase.source, title: `src/ui/${showcase.slug}.ts`, collapsible: true }
              })
            )
          )
        )
      )
    )
  }
})
