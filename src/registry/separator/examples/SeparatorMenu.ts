import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Separator } from "#ui/separator"

const SeparatorMenuMessage = UiSchema.TaggedEnum({ ClickedAction: { name: Schema.String } })

const groups = [
  [{ name: "Rename", keys: "F2" }, { name: "Duplicate", keys: "⌘D" }],
  [{ name: "Share", keys: "" }, { name: "Move to", keys: "" }],
  [{ name: "Delete", keys: "⌫" }]
]

export const SeparatorMenu = Html.component({
  name: "SeparatorMenu",
  model: Schema.Struct({ last: Schema.NullOr(Schema.String) }),
  message: SeparatorMenuMessage
}).make({
  init: () => ({ last: null }),
  update: {
    ClickedAction: ($, { name }) => $.evolve({ last: name })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-4").children(
      h.div.class("grid w-56 rounded-lg border bg-popover p-1 shadow-float").children(
        groups.flatMap((group, index) => [
          index > 0 ? Separator(h, { class: "-mx-1 my-1 data-[orientation=horizontal]:w-auto" }) : undefined,
          ...group.map((action) =>
            h.button
              .class(
                "flex items-center justify-between gap-3 rounded-sm px-2 py-1.5 text-left text-[13px] hover:bg-accent " +
                  (action.name === "Delete" ? "text-destructive" : "text-foreground")
              )
              .on("click", SeparatorMenuMessage.ClickedAction({ name: action.name }))
              .children(
                action.name,
                action.keys === ""
                  ? undefined
                  : h.kbd.class("font-mono text-[11px] text-muted-foreground").children(action.keys)
              )
          )
        ])
      ),
      h.p.class("m-0 text-xs text-muted-foreground").children(
        model.last === null ? "Pick an action" : `Picked: ${model.last}`
      )
    )
})
