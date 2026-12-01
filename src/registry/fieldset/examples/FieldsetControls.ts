import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Fieldset, NumberField, Slider } from "@effect/ui-kit"
import { Schema } from "effect"
import { FieldsetLegend, FieldsetRoot } from "#ui/fieldset"
import {
  NumberFieldDecrement,
  NumberFieldGroup,
  NumberFieldIncrement,
  NumberFieldInput,
  NumberFieldLabel,
  NumberFieldRoot
} from "#ui/number-field"
import {
  SliderControl,
  SliderHeader,
  SliderIndicator,
  SliderLabel,
  SliderRoot,
  SliderThumb,
  SliderTrack,
  SliderValue
} from "#ui/slider"

const FieldsetControlsMessage = UiSchema.TaggedEnum({
  ToggledOverride: { checked: Schema.Boolean },
  MovedSlider: { value: Schema.Number },
  UpdatedNumberField: { value: Schema.NullOr(Schema.Number) }
})

export const FieldsetControls = Html.component({
  name: "FieldsetControls",
  model: Schema.Struct({
    override: Schema.Boolean,
    volume: Schema.Number,
    speed: Schema.NullOr(Schema.Number)
  }),
  message: FieldsetControlsMessage
}).make({
  init: () => ({ override: false, volume: 60, speed: 1 }),
  update: {
    ToggledOverride: ($, { checked }) => $.evolve({ override: checked }),
    MovedSlider: ($, { value }) => $.evolve({ volume: value }),
    UpdatedNumberField: ($, { value }) => $.evolve({ speed: value })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-90 flex-col gap-3.5").children(
      h.label.class("flex items-center gap-2 text-[13px]").children(
        h.input.class("size-3.5 accent-brand").attr("type", "checkbox").checked(model.override)
          .on("change", ({ checked }) => FieldsetControlsMessage.ToggledOverride({ checked })),
        "Override the workspace defaults"
      ),
      Fieldset(h, {
        props: { disabled: !model.override },
        view: (fieldset) =>
          FieldsetRoot(h, fieldset, { variant: "card" }).children(
            FieldsetLegend(h, fieldset).children("Playback"),
            // A control with no Field around it is disabled by the browser alone,
            // so its own parts take `disabled: fieldset.disabled`.
            Slider(h, {
              props: { value: model.volume, disabled: fieldset.disabled },
              onEmit: {
                Moved: ({ value }) =>
                  typeof value === "number" ? FieldsetControlsMessage.MovedSlider({ value }) : undefined,
                Committed: () => undefined
              },
              view: (slider) =>
                SliderRoot(h, slider).children(
                  SliderHeader(h, slider)
                    .children(
                      SliderLabel(h).attr("for", "fieldset-volume").children("Volume"),
                      SliderValue(h, slider).children(`${model.volume}%`)
                    ),
                  SliderControl(h, slider).children(
                    SliderTrack(h, slider).children(
                      SliderIndicator(h, slider),
                      SliderThumb(h, slider, {
                        input: h.input.attrs({ id: "fieldset-volume", name: "volume" })
                      })
                    )
                  )
                )
            }),
            NumberField(h, {
              props: {
                value: model.speed,
                min: 0.25,
                max: 3,
                step: 0.25,
                name: "speed",
                locale: "en-US",
                disabled: fieldset.disabled
              },
              onEmit: {
                Updated: ({ value }) => FieldsetControlsMessage.UpdatedNumberField({ value }),
                Committed: () => undefined
              },
              view: (numberField) =>
                NumberFieldRoot(h, numberField).children(
                  NumberFieldLabel(h, numberField).attr("for", "fieldset-speed").children("Speed"),
                  NumberFieldGroup(h, numberField).children(
                    NumberFieldDecrement(h, numberField),
                    NumberFieldInput(h, numberField, { element: h.input.attr("id", "fieldset-speed") }),
                    NumberFieldIncrement(h, numberField)
                  )
                )
            })
          )
      })
    )
})
