import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/direction-provider.ts?code"
import { DirectionProviderNested } from "./examples/DirectionProviderNested.ts"
import directionProviderNestedCode from "./examples/DirectionProviderNested.ts?code"
import { DirectionProviderSlider } from "./examples/DirectionProviderSlider.ts"
import directionProviderSliderCode from "./examples/DirectionProviderSlider.ts?code"
import { DirectionProviderTabs } from "./examples/DirectionProviderTabs.ts"
import directionProviderTabsCode from "./examples/DirectionProviderTabs.ts?code"
import { DirectionProviderToggleGroup } from "./examples/DirectionProviderToggleGroup.ts"
import directionProviderToggleGroupCode from "./examples/DirectionProviderToggleGroup.ts?code"

export const entry: ComponentEntry = {
  slug: "direction-provider",
  name: "DirectionProvider",
  description:
    "Tells the components inside it which way the text runs, so the keys that follow the reading direction go the right way.",
  kind: "component",
  source,
  examples: [
    {
      id: "tabs",
      title: "Switching direction",
      description: "Tabs inside a provider. Right to left, Arrow Left moves to the next tab.",
      code: directionProviderTabsCode,
      render: (h) => DirectionProviderTabs(h, {})
    },
    {
      id: "toggle-group",
      title: "Side by side",
      description: "The same toggle group under two providers. Focus an item in each and press Arrow Right.",
      code: directionProviderToggleGroupCode,
      render: (h) => DirectionProviderToggleGroup(h, {})
    },
    {
      id: "slider",
      title: "Slider",
      description: "A right-to-left slider has its minimum on the right, and Arrow Left adds a step.",
      code: directionProviderSliderCode,
      render: (h) => DirectionProviderSlider(h, {})
    },
    {
      id: "nested",
      title: "Nested providers",
      description: "A component follows the nearest provider: a left-to-right code block inside a right-to-left page.",
      code: directionProviderNestedCode,
      render: (h) => DirectionProviderNested(h, {})
    }
  ],
  parts: [
    { name: "direction", description: "\"ltr\" or \"rtl\": the provider's direction, for markup that depends on it, such as a dir attribute." }
  ],
  props: [
    { name: "direction", type: "\"ltr\" | \"rtl\"", description: "The reading direction the components inside follow. \"ltr\" by default." }
  ]
}
