import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { DirectionProvider, DirectionProviderDirection, Slider } from "@effect/ui-kit"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { DirectionRegion } from "#ui/direction-provider"

const DirectionProviderSliderMessage = UiSchema.TaggedEnum({
  PressedSwitchDirection: {},
  MovedVolume: { value: Schema.Number }
})

export const DirectionProviderSlider = Html.component({
  name: "DirectionProviderSlider",
  model: Schema.Struct({ direction: DirectionProviderDirection, volume: Schema.Number }),
  message: DirectionProviderSliderMessage
}).make({
  init: () => ({ direction: "rtl", volume: 30 }),
  update: {
    PressedSwitchDirection: ($) => $.evolve({ direction: (direction) => (direction === "ltr" ? "rtl" : "ltr") }),
    MovedVolume: ($, { value }) => $.evolve({ volume: value })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-xs flex-col items-start gap-4").children(
      DirectionProvider(h, {
        props: { direction: model.direction },
        view: (directionProvider) =>
          DirectionRegion(h, directionProvider, { class: "grid w-full gap-3" }).children(
            h.div.class("flex items-center justify-between").children(
              h.span.class("text-[13px] font-medium").children(directionProvider.direction === "rtl" ? "مستوى الصوت" : "Volume"),
              h.span.class("text-xs text-muted-foreground tabular-nums").children(String(model.volume))
            ),
            // In a right-to-left slider `min` is on the right, and Arrow Left adds a step.
            Slider(h, {
              props: { value: model.volume },
              onEmit: {
                Moved: ({ value }) =>
                  typeof value === "number" ? DirectionProviderSliderMessage.MovedVolume({ value }) : undefined,
                Committed: () => undefined
              },
              view: (slider) =>
                slider.root(h.div).children(
                  slider.control(h.div.class("flex h-5 touch-none items-center")).children(
                    slider.track(h.div.class("relative h-1.5 w-full rounded-full bg-muted")).children(
                      slider.indicator(h.div.class(
                        "absolute inset-y-0 left-[var(--slider-indicator-start)] w-[var(--slider-indicator-size)] rounded-full bg-brand"
                      )),
                      slider.thumb({
                        element: h.div.class(
                          "absolute top-1/2 left-[var(--slider-thumb-position)] size-4 -translate-1/2 rounded-full border " +
                            "border-brand bg-background shadow-sm has-focus-visible:ring-2 has-focus-visible:ring-ring"
                        ),
                        input: h.input.attr("aria-label", "Volume")
                      })
                    )
                  )
                )
            })
          )
      }),
      Button(h, { variant: "outline", size: "sm", onPress: DirectionProviderSliderMessage.PressedSwitchDirection() })
        .children(model.direction === "rtl" ? "Switch to left to right" : "Switch to right to left")
    )
})
