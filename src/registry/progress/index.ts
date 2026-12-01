import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/progress.ts?code"
import { ProgressControlled } from "./examples/ProgressControlled.ts"
import progressControlledCode from "./examples/ProgressControlled.ts?code"
import { ProgressIndeterminate } from "./examples/ProgressIndeterminate.ts"
import progressIndeterminateCode from "./examples/ProgressIndeterminate.ts?code"
import { ProgressSizes } from "./examples/ProgressSizes.ts"
import progressSizesCode from "./examples/ProgressSizes.ts?code"
import { ProgressStates } from "./examples/ProgressStates.ts"
import progressStatesCode from "./examples/ProgressStates.ts?code"
import { ProgressSteps } from "./examples/ProgressSteps.ts"
import progressStepsCode from "./examples/ProgressSteps.ts?code"
import { ProgressUpload } from "./examples/ProgressUpload.ts"
import progressUploadCode from "./examples/ProgressUpload.ts?code"

export const entry: ComponentEntry = {
  slug: "progress",
  name: "Progress",
  description: "A progress bar for a task that takes a while, whose value lives in your Model.",
  kind: "component",
  source,
  examples: [
    {
      id: "upload",
      title: "With a label and a value",
      description: "A Subscription ticks the value in the Model, and stops once it reaches the end.",
      code: progressUploadCode,
      render: (h) => ProgressUpload(h, {})
    },
    {
      id: "controlled",
      title: "Controlled",
      description: "The bar alone, named with aria-label, following a value that buttons change.",
      code: progressControlledCode,
      render: (h) => ProgressControlled(h, {})
    },
    {
      id: "indeterminate",
      title: "Indeterminate",
      description: "A null value is unknown progress: the kit sets data-indeterminate and no width.",
      code: progressIndeterminateCode,
      render: (h) => ProgressIndeterminate(h, {})
    },
    {
      id: "sizes",
      title: "Sizes",
      description: "Three track heights from the size option of the root.",
      code: progressSizesCode,
      render: (h) => ProgressSizes(h, {})
    },
    {
      id: "states",
      title: "Colours by state",
      description: "The variant option of the root picks the fill: brand, success or destructive.",
      code: progressStatesCode,
      render: (h) => ProgressStates(h, {})
    },
    {
      id: "steps",
      title: "Steps in a card",
      description: "min, max and valueText turn the percentage into a step count.",
      code: progressStepsCode,
      render: (h) => ProgressSteps(h, {})
    }
  ],
  parts: [
    { name: "root", description: "The <div role=\"progressbar\">. Its aria-labelledby points at the label." },
    { name: "label", description: "A <span> inside the root that names the bar." },
    { name: "value", description: "A <span> that shows the value text when it has no children." },
    { name: "track", description: "The <div> the indicator fills." },
    { name: "indicator", description: "The <div> inside the track. The kit sets its width while the value is known." },
    { name: "status, percentage, valueText", description: "Plain values for markup that depends on them." }
  ],
  props: [
    { name: "value", type: "number | null", description: "How far the task has got. Required. null means unknown (indeterminate)." },
    { name: "min", type: "number", description: "The start of the range. 0 by default." },
    { name: "max", type: "number", description: "The end of the range. 100 by default." },
    { name: "valueText", type: "string", description: "The text for aria-valuetext and the value part. The rounded percentage when left out." }
  ],
  dataAttributes: [
    { name: "data-progressing", description: "On every part while the value is below max." },
    { name: "data-complete", description: "On every part once the value is max." },
    { name: "data-indeterminate", description: "On every part while the value is null." }
  ]
}
