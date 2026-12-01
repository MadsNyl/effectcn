import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { ToggleGroup } from "@effect/ui-kit"
import { Schema } from "effect"
import { ToggleGroupItem, ToggleGroupRoot } from "#ui/toggle-group"

const ToggleGroupOutlineMessage = UiSchema.TaggedEnum({
  ToggledView: { value: Schema.Array(Schema.String) }
})

const views = [
  { value: "list", label: "List" },
  { value: "board", label: "Board" },
  { value: "calendar", label: "Calendar" }
]

export const ToggleGroupOutline = Html.component({
  name: "ToggleGroupOutline",
  model: Schema.Struct({ view: Schema.String }),
  message: ToggleGroupOutlineMessage
}).make({
  init: () => ({ view: "board" }),
  update: {
    // Releasing the pressed item asks for an empty value. Keeping the Model as it is makes one always pressed.
    ToggledView: ($, { value }) => {
      const [view] = value
      return view === undefined ? $.model : $.evolve({ view })
    }
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-4").children(
      ToggleGroup(h, {
        props: { value: [model.view], items: views.map(({ value }) => ({ value })) },
        onEmit: { Toggled: ({ value }) => ToggleGroupOutlineMessage.ToggledView({ value }) },
        view: (toggleGroup) =>
          ToggleGroupRoot(h, toggleGroup, { variant: "outline" }).attr("aria-label", "View")
            .children(
              views.map(({ label, value }) =>
                ToggleGroupItem(h, toggleGroup, { value }).children(label)
              )
            )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(`Showing the ${model.view}`)
    )
})
