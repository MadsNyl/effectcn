import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { Separator } from "#ui/separator"

const SeparatorVerticalMessage = UiSchema.TaggedEnum({ PressedTool: { name: Schema.String } })

const groups = [["Undo", "Redo"], ["Bold", "Italic", "Underline"], ["Link"]]

export const SeparatorVertical = Html.component({
  name: "SeparatorVertical",
  model: Schema.Struct({ last: Schema.NullOr(Schema.String) }),
  message: SeparatorVerticalMessage
}).make({
  init: () => ({ last: null }),
  update: {
    PressedTool: ($, { name }) => $.evolve({ last: name })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-4").children(
      h.div.class("flex items-center gap-1 rounded-md border p-1").attrs({ role: "toolbar", "aria-label": "Formatting" })
        .children(
          groups.flatMap((group, index) => [
            index > 0 ? Separator(h, { props: { orientation: "vertical" }, class: "mx-1 my-1.5" }) : undefined,
            ...group.map((name) =>
              Button(h, { variant: "ghost", size: "sm", onPress: SeparatorVerticalMessage.PressedTool({ name }) })
                .children(name)
            )
          ])
        ),
      h.p.class("m-0 text-xs text-muted-foreground").children(
        model.last === null ? "Pick a tool" : `Last used: ${model.last}`
      )
    )
})
