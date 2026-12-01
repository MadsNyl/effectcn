import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { DirectionProvider, DirectionProviderDirection, ToggleGroup } from "@effect/ui-kit"
import { Schema } from "effect"
import { DirectionRegion } from "#ui/direction-provider"

const DirectionProviderToggleGroupMessage = UiSchema.TaggedEnum({
  ToggledAlignment: { direction: DirectionProviderDirection, value: Schema.Array(Schema.String) }
})

const alignments = ["start", "center", "end", "justify"]

const directions: ReadonlyArray<DirectionProviderDirection> = ["ltr", "rtl"]

export const DirectionProviderToggleGroup = Html.component({
  name: "DirectionProviderToggleGroup",
  model: Schema.Struct({ ltr: Schema.Array(Schema.String), rtl: Schema.Array(Schema.String) }),
  message: DirectionProviderToggleGroupMessage
}).make({
  init: () => ({ ltr: ["start"], rtl: ["start"] }),
  update: {
    ToggledAlignment: ($, { direction, value }) => $.evolve({ [direction]: value })
  },
  view: (h, model) =>
    h.div.class("grid grid-cols-2 gap-8").children(
      directions.map((direction) =>
        // Two providers in one view, so each has a key, and so does the group inside.
        DirectionProvider(h, {
          key: direction,
          props: { direction },
          view: (directionProvider) =>
            DirectionRegion(h, directionProvider, { class: "flex flex-col items-start gap-3" }).children(
              h.span.class("text-[13px] font-medium").children(direction === "ltr" ? "Left to right" : "من اليمين إلى اليسار"),
              ToggleGroup(h, {
                key: direction,
                props: { value: model[direction], items: alignments.map((value) => ({ value })) },
                onEmit: ({ value }) => DirectionProviderToggleGroupMessage.ToggledAlignment({ direction, value }),
                view: (toggleGroup) =>
                  toggleGroup
                    .root(h.div.class("inline-flex gap-0.5 rounded-md border p-0.5").attr("aria-label", "Text alignment"))
                    .children(
                      alignments.map((value) =>
                        toggleGroup
                          .item({
                            element: h.button
                              .class(
                                "rounded-sm px-2.5 py-1 text-xs font-medium text-muted-foreground transition-colors " +
                                  "duration-150 hover:bg-accent data-[pressed]:bg-brand data-[pressed]:text-brand-foreground"
                              ),
                            value
                          })
                          .children(value)
                      )
                    )
              }),
              h.p.class("text-xs text-muted-foreground").children(`Arrow Right moves to the ${direction === "ltr" ? "next" : "previous"} item`)
            )
        })
      )
    )
})
