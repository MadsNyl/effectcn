import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/slider.ts?code"
import { SliderBasic } from "./examples/SliderBasic.ts"
import sliderBasicCode from "./examples/SliderBasic.ts?code"
import { SliderDisabled } from "./examples/SliderDisabled.ts"
import sliderDisabledCode from "./examples/SliderDisabled.ts?code"
import { SliderRange } from "./examples/SliderRange.ts"
import sliderRangeCode from "./examples/SliderRange.ts?code"
import { SliderSteps } from "./examples/SliderSteps.ts"
import sliderStepsCode from "./examples/SliderSteps.ts?code"
import { SliderWithValue } from "./examples/SliderWithValue.ts"
import sliderWithValueCode from "./examples/SliderWithValue.ts?code"
import { SliderVertical } from "./examples/SliderVertical.ts"
import sliderVerticalCode from "./examples/SliderVertical.ts?code"

export const entry: ComponentEntry = {
  slug: "slider",
  name: "Slider",
  description: "A controlled slider with one thumb or several, dragged or moved with the keyboard.",
  kind: "component",
  source,
  examples: [
    {
      id: "basic",
      title: "Basic",
      description: "Moved reports every value on the way, and Committed the one the user left.",
      code: sliderBasicCode,
      render: (h) => SliderBasic(h, {})
    },
    {
      id: "range",
      title: "Range",
      description: "An array value draws one thumb per number, kept a few steps apart.",
      code: sliderRangeCode,
      render: (h) => SliderRange(h, {})
    },
    {
      id: "value",
      title: "With a label and value",
      description: "A label for the thumb's input and an <output> for the value, with a fractional step.",
      code: sliderWithValueCode,
      render: (h) => SliderWithValue(h, {})
    },
    {
      id: "steps",
      title: "Steps and marks",
      description: "Five stops with a mark under each.",
      code: sliderStepsCode,
      render: (h) => SliderSteps(h, {})
    },
    {
      id: "vertical",
      title: "Vertical",
      description: "Three keyed sliders with orientation: \"vertical\".",
      code: sliderVerticalCode,
      render: (h) => SliderVertical(h, {})
    },
    {
      id: "disabled",
      title: "Disabled",
      description: "A disabled slider takes no press and no key, and emits nothing.",
      code: sliderDisabledCode,
      render: (h) => SliderDisabled(h, {})
    }
  ],
  parts: [
    { name: "root", description: "Any element, role=\"group\"." },
    { name: "value", description: "An <output> for the current value." },
    { name: "control", description: "A <div>, the area that takes pointer presses." },
    { name: "track", description: "Any element inside the control." },
    { name: "indicator", description: "Any element inside the track, the filled range." },
    { name: "thumb", description: "thumb({ element, input, index }): the element you see, with the <input type=\"range\"> placed inside it." }
  ],
  props: [
    { name: "value", type: "number | number[]", description: "One number for one thumb, or one number per thumb." },
    { name: "min / max", type: "number", description: "0 and 100 by default." },
    { name: "step", type: "number", description: "1 by default. A drag lands on a multiple of it from min." },
    { name: "largeStep", type: "number", description: "What Shift with an arrow, PageUp and PageDown move by. 10 by default." },
    { name: "minStepsBetweenValues", type: "number", description: "How many steps apart two thumbs stay." },
    { name: "orientation", type: "\"horizontal\" | \"vertical\"", description: "\"horizontal\" by default." },
    { name: "thumbCollisionBehavior", type: "\"push\" | \"swap\" | \"none\"", description: "What a thumb dragged into another does. \"push\" by default." },
    { name: "disabled", type: "boolean", description: "Disables every input, and the slider emits nothing." }
  ],
  events: [
    { name: "Moved", description: "Each value the user moves to, during a drag and for each key." },
    { name: "Committed", description: "The value once the pointer is released, and after each key." }
  ],
  dataAttributes: [
    { name: "data-orientation", description: "horizontal or vertical, on every part." },
    { name: "data-dragging", description: "A thumb is being dragged." },
    { name: "data-disabled", description: "The slider is disabled." },
    { name: "data-index", description: "On a thumb, the value it shows." },
    { name: "--slider-thumb-position", description: "On a thumb, a percentage from the left, or from the bottom when vertical." },
    { name: "--slider-indicator-start / --slider-indicator-size", description: "On the indicator, where the filled range starts and how long it is." }
  ]
}
