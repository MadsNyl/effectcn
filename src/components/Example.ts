import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Code } from "../lib/code.ts"
import { CodeBlock } from "./CodeBlock.ts"

export const ExampleMessage = UiSchema.TaggedEnum({
  ClickedPreviewTab: {},
  ClickedCodeTab: {}
})

/**
 * The frame around a live example: a Preview tab with
 * the running component, and a Code tab with the source it runs.
 */
export const Example = Html.component({
  name: "Example",
  props: Schema.Struct({
    code: Code,
    layout: Schema.optional(Schema.Literals(["center", "stretch"]))
  }),
  model: Schema.Struct({ tab: Schema.Literals(["preview", "code"]) }),
  message: ExampleMessage,
  slots: ["preview"]
}).make({
  init: () => ({ tab: "preview" as const }),
  update: {
    ClickedPreviewTab: ($) => $.evolve({ tab: "preview" as const }),
    ClickedCodeTab: ($) => $.evolve({ tab: "code" as const })
  },
  view: (h, model) =>
    h.div.class("example").children(
      h.div.class("example-tabs").attr("role", "tablist").children(
        h.button.class("example-tab").attrs({
          type: "button",
          role: "tab",
          "aria-selected": model.tab === "preview" ? "true" : "false"
        }).on("click", ExampleMessage.ClickedPreviewTab()).children("Preview"),
        h.button.class("example-tab").attrs({
          type: "button",
          role: "tab",
          "aria-selected": model.tab === "code" ? "true" : "false"
        }).on("click", ExampleMessage.ClickedCodeTab()).children("Code")
      ),
      // The preview stays mounted under the Code tab, so the example keeps its state.
      h.div.class("example-preview").attrs({
        "data-layout": h.props.layout ?? "center",
        hidden: model.tab === "preview" ? undefined : ""
      }).children(h.slots.preview),
      // The code is in the page from the start, so a reader that runs no
      // JavaScript, such as a crawler, gets it too.
      h.div.class("example-code").attr("hidden", model.tab === "code" ? undefined : "").children(
        CodeBlock(h, { props: { code: h.props.code } })
      )
    )
})
