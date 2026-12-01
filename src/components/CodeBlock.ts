import { Command, UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Effect, Schema } from "effect"
import { Code } from "../lib/code.ts"
import { buttonVariants } from "#ui/button"
import { Icon } from "./Icon.ts"

export const CodeBlockMessage = UiSchema.TaggedEnum({
  ClickedCopy: {},
  CompletedCopyCode: {},
  ClickedExpand: {},
  ClickedCollapse: {}
})

const CopyCode = Command.make(
  "CopyCode",
  { args: { text: Schema.String } },
  ({ text }) =>
    Effect.promise(() => navigator.clipboard.writeText(text).catch(() => undefined)).pipe(
      Effect.andThen(Effect.sleep("1500 millis")),
      Effect.as(CodeBlockMessage.CompletedCopyCode())
    )
)

/** Highlighted source with a copy button. Long code can start collapsed. */
export const CodeBlock = Html.component({
  name: "CodeBlock",
  props: Schema.Struct({
    code: Code,
    /** A file name or label shown above the code. */
    title: Schema.optional(Schema.String),
    /** Start collapsed, with a button that shows the rest. */
    collapsible: Schema.optional(Schema.Boolean)
  }),
  model: Schema.Struct({ copied: Schema.Boolean, expanded: Schema.Boolean }),
  message: CodeBlockMessage
}).make({
  init: () => ({ copied: false, expanded: false }),
  update: {
    ClickedCopy: ($) => $.evolve({ copied: true }).run(CopyCode.make({ text: $.props.code.raw })),
    CompletedCopyCode: ($) => $.evolve({ copied: false }),
    ClickedExpand: ($) => $.evolve({ expanded: true }),
    ClickedCollapse: ($) => $.evolve({ expanded: false })
  },
  view: (h, model) => {
    const { code, title, collapsible } = h.props
    const collapsed = collapsible === true && !model.expanded && code.lines.length > 12
    return h.figure.class("code-block").attrs({
      "data-collapsed": collapsed ? "" : undefined,
      "data-titled": title === undefined ? undefined : ""
    }).children(
      title !== undefined && h.figcaption.class("code-title").children(title),
      h.button.class("code-copy").attrs({
        type: "button",
        "aria-label": model.copied ? "Copied" : "Copy code",
        "data-copied": model.copied ? "" : undefined
      }).on("click", CodeBlockMessage.ClickedCopy()).children(
        Icon(h, model.copied ? "check" : "copy")
      ),
      h.pre.class("code-pre").attr("data-lang", code.lang).children(
        h.code.children(
          ...code.lines.map((line) =>
            h.span.class("code-line").children(
              ...line.map(([text, kind]) =>
                kind === undefined ? text ?? "" : h.span.class(`tk-${kind}`).children(text ?? "")
              ),
              "\n"
            )
          )
        )
      ),
      collapsible === true && code.lines.length > 12 &&
        h.div.class("code-expand").children(
          h.button.class(buttonVariants({ variant: "outline", size: "sm" })).attr("type", "button")
            .on("click", collapsed ? CodeBlockMessage.ClickedExpand() : CodeBlockMessage.ClickedCollapse())
            .children(collapsed ? "Expand" : "Collapse")
        )
    )
  }
})
