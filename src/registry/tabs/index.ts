import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/tabs.ts?code"
import { TabsForms } from "./examples/TabsForms.ts"
import tabsFormsCode from "./examples/TabsForms.ts?code"
import { TabsIcons } from "./examples/TabsIcons.ts"
import tabsIconsCode from "./examples/TabsIcons.ts?code"
import { TabsLinks } from "./examples/TabsLinks.ts"
import tabsLinksCode from "./examples/TabsLinks.ts?code"
import { TabsSegmented } from "./examples/TabsSegmented.ts"
import tabsSegmentedCode from "./examples/TabsSegmented.ts?code"
import { TabsUnderline } from "./examples/TabsUnderline.ts"
import tabsUnderlineCode from "./examples/TabsUnderline.ts?code"
import { TabsVertical } from "./examples/TabsVertical.ts"
import tabsVerticalCode from "./examples/TabsVertical.ts?code"

export const entry: ComponentEntry = {
  slug: "tabs",
  name: "Tabs",
  description: "A list of tabs, each showing one panel while it is active.",
  kind: "component",
  source,
  examples: [
    {
      id: "underline",
      title: "Underline",
      description: "An indicator slides under the active tab, placed with the --active-tab-* variables the kit measures.",
      code: tabsUnderlineCode,
      render: (h) => TabsUnderline(h, {}),
      layout: "stretch"
    },
    {
      id: "segmented",
      title: "Segmented",
      description: "The same indicator as a raised pill behind the active tab.",
      code: tabsSegmentedCode,
      render: (h) => TabsSegmented(h, {})
    },
    {
      id: "vertical",
      title: "Vertical",
      description: "Up and Down move between the tabs, and with activateOnFocus they switch the panel too.",
      code: tabsVerticalCode,
      render: (h) => TabsVertical(h, {}),
      layout: "stretch"
    },
    {
      id: "icons",
      title: "Icons and a disabled tab",
      description: "A disabled tab keeps its place in the arrow keys' order and never activates.",
      code: tabsIconsCode,
      render: (h) => TabsIcons(h, {}),
      layout: "stretch"
    },
    {
      id: "forms",
      title: "Forms in panels",
      description: "With keepMounted a hidden panel stays in the page, so a half-filled form survives a switch.",
      code: tabsFormsCode,
      render: (h) => TabsForms(h, {})
    },
    {
      id: "links",
      title: "Link tabs",
      description: "A tab can be an <a>, with an address to copy or open in a new tab. Here follow is off, so a click only activates.",
      code: tabsLinksCode,
      render: (h) => TabsLinks(h, {}),
      layout: "stretch"
    }
  ],
  parts: [
    { name: "root", description: "Any element around the list and the panels. It points each tab at its panel." },
    { name: "list", description: "Any element around the tabs: the tablist." },
    { name: "tab({ element, value })", description: "A <button> or an <a> in the list." },
    { name: "indicator", description: "Any element in the list, placed against it. undefined while no tab is active, hidden until measured." },
    { name: "panel({ element, value })", description: "Any element in the root. undefined while hidden, unless kept mounted." }
  ],
  props: [
    { name: "value", type: "string | null", description: "The active tab. Required: the consumer owns it." },
    { name: "tabs", type: "ReadonlyArray<{ value, disabled?, keepMounted? }>", description: "Every tab, in the order the list shows them." },
    { name: "orientation", type: "\"horizontal\" | \"vertical\"", description: "Which arrow keys move between tabs. Default \"horizontal\"." },
    { name: "activateOnFocus", type: "boolean", description: "Moving focus with the arrow keys also activates the tab." },
    { name: "loopFocus", type: "boolean", description: "The arrow keys wrap around. Default true." },
    { name: "keepMounted", type: "boolean", description: "Keeps every panel drawn, hidden while its tab isn't active." }
  ],
  events: [
    { name: "Selected({ value, activationDirection })", description: "Asks for value to be the tab the user activated." }
  ],
  dataAttributes: [
    { name: "data-orientation", description: "On every part: horizontal or vertical." },
    { name: "data-activation-direction", description: "On every part: left, right, up, down or none, where the active tab moved." },
    { name: "data-active", description: "On the active tab." },
    { name: "data-disabled", description: "On a disabled tab." },
    { name: "data-hidden", description: "On a panel that is kept mounted while hidden." },
    { name: "data-starting-style / data-ending-style", description: "On a panel for its first frame, and while it plays its exit." },
    { name: "--active-tab-left / -top / -width / -height", description: "CSS variables on the indicator, in pixels from the list's padding box." }
  ]
}
