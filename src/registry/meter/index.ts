import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/meter.ts?code"
import { MeterBattery } from "./examples/MeterBattery.ts"
import meterBatteryCode from "./examples/MeterBattery.ts?code"
import { MeterPassword } from "./examples/MeterPassword.ts"
import meterPasswordCode from "./examples/MeterPassword.ts?code"
import { MeterSizes } from "./examples/MeterSizes.ts"
import meterSizesCode from "./examples/MeterSizes.ts?code"
import { MeterStatCard } from "./examples/MeterStatCard.ts"
import meterStatCardCode from "./examples/MeterStatCard.ts?code"
import { MeterStorage } from "./examples/MeterStorage.ts"
import meterStorageCode from "./examples/MeterStorage.ts?code"
import { MeterThresholds } from "./examples/MeterThresholds.ts"
import meterThresholdsCode from "./examples/MeterThresholds.ts?code"

export const entry: ComponentEntry = {
  slug: "meter",
  name: "Meter",
  description: "A measurement within a known range, such as disk usage or a battery level.",
  kind: "component",
  source,
  examples: [
    {
      id: "storage",
      title: "Disk usage",
      description: "max and valueText turn 12 of 16 into a three-quarter bar that reads in gigabytes.",
      code: meterStorageCode,
      render: (h) => MeterStorage(h, {})
    },
    {
      id: "thresholds",
      title: "Thresholds",
      description: "The meter has no states, so the level option colours the fill from the Model's value.",
      code: meterThresholdsCode,
      render: (h) => MeterThresholds(h, {})
    },
    {
      id: "sizes",
      title: "Sizes",
      description: "Three track heights from the size option of the root.",
      code: meterSizesCode,
      render: (h) => MeterSizes(h, {})
    },
    {
      id: "password",
      title: "Password strength",
      description: "Five checks on what was typed, as a meter from 0 to 5 with a name for each score.",
      code: meterPasswordCode,
      render: (h) => MeterPassword(h, {})
    },
    {
      id: "stat-card",
      title: "In a card",
      description: "Several meters in a usage card. The ones near their quota change colour.",
      code: meterStatCardCode,
      render: (h) => MeterStatCard(h, {})
    },
    {
      id: "ring",
      title: "Ring",
      description: "MeterRing skips the indicator and draws a ring from meter.percentage.",
      code: meterBatteryCode,
      render: (h) => MeterBattery(h, {})
    }
  ],
  parts: [
    { name: "root", description: "The <div role=\"meter\">. Its aria-labelledby points at the label." },
    { name: "label", description: "A <span> inside the root that names the meter." },
    { name: "value", description: "A <span> that shows the value text when it has no children." },
    { name: "track", description: "The <div> the indicator fills." },
    { name: "indicator", description: "The <div> inside the track, whose width the kit sets." },
    { name: "percentage, valueText", description: "Plain values, for a vertical meter or a ring." }
  ],
  props: [
    { name: "value", type: "number", description: "The measurement. Required. A value outside the range is clamped to it." },
    { name: "min", type: "number", description: "The start of the range. 0 by default." },
    { name: "max", type: "number", description: "The end of the range. 100 by default." },
    { name: "valueText", type: "string", description: "The text for aria-valuetext and the value part. The rounded percentage when left out." }
  ],
  dataAttributes: [
    { name: "(none)", description: "A meter has no states to style. The ui file writes data-size and data-level on the root from its options." }
  ]
}
