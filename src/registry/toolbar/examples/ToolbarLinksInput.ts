import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Button, Toolbar } from "@effect/ui-kit"
import { Schema } from "effect"
import { ToolbarButton, ToolbarInput, ToolbarLink, ToolbarRoot, ToolbarSeparator } from "#ui/toolbar"

const ToolbarLinksInputMessage = UiSchema.TaggedEnum({
  PressedNew: {},
  UpdatedSearch: { value: Schema.String }
})

export const ToolbarLinksInput = Html.component({
  name: "ToolbarLinksInput",
  model: Schema.Struct({ search: Schema.String, created: Schema.Number }),
  message: ToolbarLinksInputMessage
}).make({
  init: () => ({ search: "", created: 0 }),
  update: {
    PressedNew: ($) => $.evolve({ created: (created) => created + 1 }),
    UpdatedSearch: ($, { value }) => $.evolve({ search: value })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-4").children(
      Toolbar(h, {
        props: { items: [{ value: "new" }, { value: "docs" }, { value: "source" }, { value: "search" }] },
        view: (toolbar) =>
          ToolbarRoot(h, toolbar, { label: "Issues" }).children(
            Button(h, {
              element: ToolbarButton(h, toolbar, { value: "new", size: "text" }),
              onPress: ToolbarLinksInputMessage.PressedNew()
            }).children("New issue"),
            ToolbarSeparator(h, toolbar),
            ToolbarLink(h, toolbar, { value: "docs", href: "https://effect.website/docs" })
              .attrs({ target: "_blank", rel: "noreferrer" })
              .children("Docs"),
            ToolbarLink(h, toolbar, { value: "source", href: "https://github.com/Effect-TS/ui" })
              .attrs({ target: "_blank", rel: "noreferrer" })
              .children("Source"),
            // Left and Right also move the caret, so a text input goes last.
            ToolbarInput(h, toolbar, { value: "search", type: "search", placeholder: "Search issues…" })
              .value(model.search)
              .on("input", ({ value }) => ToolbarLinksInputMessage.UpdatedSearch({ value }))
          )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(
        `${model.created} created` + (model.search === "" ? "" : `, searching for "${model.search}"`)
      )
    )
})
