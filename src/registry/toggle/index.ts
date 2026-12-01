import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/toggle.ts?code"
import { ToggleBasic } from "./examples/ToggleBasic.ts"
import toggleBasicCode from "./examples/ToggleBasic.ts?code"
import { ToggleDisabled } from "./examples/ToggleDisabled.ts"
import toggleDisabledCode from "./examples/ToggleDisabled.ts?code"
import { ToggleFormatting } from "./examples/ToggleFormatting.ts"
import toggleFormattingCode from "./examples/ToggleFormatting.ts?code"
import { ToggleOutline } from "./examples/ToggleOutline.ts"
import toggleOutlineCode from "./examples/ToggleOutline.ts?code"
import { ToggleSizes } from "./examples/ToggleSizes.ts"
import toggleSizesCode from "./examples/ToggleSizes.ts?code"
import { ToggleWithText } from "./examples/ToggleWithText.ts"
import toggleWithTextCode from "./examples/ToggleWithText.ts?code"

export const entry: ComponentEntry = {
  slug: "toggle",
  name: "Toggle",
  description: "A two-state button that is pressed or not.",
  kind: "view-function",
  source,
  examples: [
    {
      id: "basic",
      title: "Basic",
      description: "An icon toggle named with aria-label.",
      code: toggleBasicCode,
      render: (h) => ToggleBasic(h, {})
    },
    {
      id: "outline",
      title: "Outline",
      description: "A bordered look, set with data-variant.",
      code: toggleOutlineCode,
      render: (h) => ToggleOutline(h, {})
    },
    {
      id: "with-text",
      title: "With text",
      description: "An icon that fills while pressed, beside a label that stays the same.",
      code: toggleWithTextCode,
      render: (h) => ToggleWithText(h, {})
    },
    {
      id: "sizes",
      title: "Sizes",
      description: "Small, default and large, set with data-size.",
      code: toggleSizesCode,
      render: (h) => ToggleSizes(h, {})
    },
    {
      id: "disabled",
      title: "Disabled",
      description: "A disabled toggle ignores clicks and leaves the tab order, pressed or not.",
      code: toggleDisabledCode,
      render: (h) => ToggleDisabled(h, {})
    },
    {
      id: "formatting",
      title: "Formatting",
      description: "Three independent toggles, each with its own field in the Model.",
      code: toggleFormattingCode,
      render: (h) => ToggleFormatting(h, {})
    }
  ],
  props: [
    { name: "pressed", type: "boolean", description: "Whether the toggle is on. Required." },
    { name: "disabled", type: "boolean", description: "Sets the native disabled attribute: skipped by Tab, ignores clicks." },
    {
      name: "element",
      type: "h.button",
      description: "An option beside props: the consumer's button, to share it with another part such as a tooltip trigger."
    }
  ],
  events: [
    { name: "onToggle", description: "({ pressed }) => message: the value the user asked for. Store it and pass it back as pressed." }
  ],
  dataAttributes: [
    { name: "data-pressed", description: "Present while the toggle is pressed." },
    { name: "data-disabled", description: "Present while the toggle is disabled." }
  ]
}
