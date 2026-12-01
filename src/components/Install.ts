import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Code, plainCode } from "../lib/code.ts"
import { addCommand, packageManagers } from "../lib/registry.ts"
import { componentHref, docsHref } from "../routes.ts"
import { CodeBlock } from "./CodeBlock.ts"

const Method = Schema.Literals(["cli", "manual"])
const Manager = Schema.Literals(packageManagers)

export const InstallMessage = UiSchema.TaggedEnum({
  ClickedMethodTab: { method: Method },
  ClickedManagerTab: { manager: Manager }
})

const methods = [["cli", "CLI"], ["manual", "Manual"]] as const

/**
 * A Showcase's installation: a CLI tab with the `shadcn add` command for a
 * chosen package manager, and a Manual tab with the Component file to copy and
 * links to the Component files it builds on. Both are in the page from the
 * start, so a reader that runs no JavaScript gets them too.
 */
export const Install = Html.component({
  name: "Install",
  props: Schema.Struct({
    slug: Schema.String,
    source: Code,
    /** The Component files this one builds on, as `[slug, name]`. */
    requires: Schema.Array(Schema.Tuple([Schema.String, Schema.String]))
  }),
  model: Schema.Struct({ method: Method, manager: Manager }),
  message: InstallMessage
}).make({
  init: () => ({ method: "cli" as const, manager: "pnpm" as const }),
  update: {
    ClickedMethodTab: ($, { method }) => $.evolve({ method }),
    ClickedManagerTab: ($, { manager }) => $.evolve({ manager })
  },
  view: (h, model) => {
    const { slug, source, requires } = h.props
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
        CodeBlock(h, { key: `cli-${model.manager}`, props: { code: plainCode(addCommand(model.manager, slug)) } })
      ),
      h.div.class("install-panel").attrs({
        id: "install-manual",
        role: "tabpanel",
        "aria-labelledby": "install-manual-tab",
        hidden: model.method === "manual" ? undefined : ""
      }).children(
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
          requires.length > 0 && h.li.children(
            h.h3.children("Copy the Component files it builds on"),
            h.p.children("This file imports them from ", h.code.children("#ui"), ":"),
            h.ul.class("list").children(
              ...requires.map(([other, name]) =>
                h.li.children(h.a.attr("href", componentHref(other)).children(name), " ", h.code.children(`src/ui/${other}.ts`))
              )
            )
          ),
          h.li.children(
            h.h3.children("Copy the component into your project"),
            h.p.children(
              "The kit owns behaviour, ARIA and data attributes. This file is the look, written with Tailwind classes, and it is yours to change."
            ),
            CodeBlock(h, { key: "source", props: { code: source, title: `src/ui/${slug}.ts`, collapsible: true } })
          )
        )
      )
    )
  }
})
