import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/separator.ts?code"
import { SeparatorBasic } from "./examples/SeparatorBasic.ts"
import separatorBasicCode from "./examples/SeparatorBasic.ts?code"
import { SeparatorLabel } from "./examples/SeparatorLabel.ts"
import separatorLabelCode from "./examples/SeparatorLabel.ts?code"
import { SeparatorMenu } from "./examples/SeparatorMenu.ts"
import separatorMenuCode from "./examples/SeparatorMenu.ts?code"
import { SeparatorVariants } from "./examples/SeparatorVariants.ts"
import separatorVariantsCode from "./examples/SeparatorVariants.ts?code"
import { SeparatorVertical } from "./examples/SeparatorVertical.ts"
import separatorVerticalCode from "./examples/SeparatorVertical.ts?code"

export const entry: ComponentEntry = {
  slug: "separator",
  name: "Separator",
  description: "A horizontal or vertical divider between sections of content.",
  kind: "view-function",
  source,
  examples: [
    {
      id: "basic",
      title: "Horizontal and vertical",
      description: "A rule under a heading, and vertical rules between the links of a row.",
      code: separatorBasicCode,
      render: (h) => SeparatorBasic(h, {})
    },
    {
      id: "vertical",
      title: "In a toolbar",
      description: "Vertical separators between groups of buttons take the row's height.",
      code: separatorVerticalCode,
      render: (h) => SeparatorVertical(h, {})
    },
    {
      id: "label",
      title: "With a label",
      description: "With the label variant, the separator's own children sit between two rules.",
      code: separatorLabelCode,
      render: (h) => SeparatorLabel(h, {})
    },
    {
      id: "menu",
      title: "In a menu",
      description: "Full-width rules between the groups of a menu-like list.",
      code: separatorMenuCode,
      render: (h) => SeparatorMenu(h, {})
    },
    {
      id: "variants",
      title: "Variants",
      description: "Four looks from the variant option, and a decorative rule that keeps the caller's role=\"none\".",
      code: separatorVariantsCode,
      render: (h) => SeparatorVariants(h, {})
    }
  ],
  parts: [
    { name: "Separator(h, options)", description: "Returns one <div> builder: chain classes, attributes and children on it." },
    { name: "options.element", description: "The caller's h.div, to share the divider with another part. h.div when left out." }
  ],
  props: [
    { name: "orientation", type: "\"horizontal\" | \"vertical\"", description: "The direction of the rule. \"horizontal\" by default." }
  ],
  dataAttributes: [
    { name: "data-orientation", description: "\"horizontal\" or \"vertical\"." },
    { name: "role, aria-orientation", description: "role=\"separator\" with its orientation, unless the caller's element has role=\"none\" or \"presentation\"." }
  ]
}
