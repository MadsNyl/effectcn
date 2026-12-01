import type { Showcase } from "#lib/showcase"
import source from "../../ui/navigation-links.ts?code"
import { NavigationLinksBasic } from "./examples/NavigationLinksBasic.ts"
import navigationLinksBasicCode from "./examples/NavigationLinksBasic.ts?code"
import { NavigationLinksHeader } from "./examples/NavigationLinksHeader.ts"
import navigationLinksHeaderCode from "./examples/NavigationLinksHeader.ts?code"
import { NavigationLinksIcons } from "./examples/NavigationLinksIcons.ts"
import navigationLinksIconsCode from "./examples/NavigationLinksIcons.ts?code"
import { NavigationLinksSegmented } from "./examples/NavigationLinksSegmented.ts"
import navigationLinksSegmentedCode from "./examples/NavigationLinksSegmented.ts?code"
import { NavigationLinksVertical } from "./examples/NavigationLinksVertical.ts"
import navigationLinksVerticalCode from "./examples/NavigationLinksVertical.ts?code"

export const showcase: Showcase = {
  slug: "navigation-links",
  name: "NavigationLinks",
  description: "A navigation landmark with a list of links, where the link to the page being shown is marked as current.",
  kind: "component",
  source,
  examples: [
    {
      id: "basic",
      title: "Basic",
      description: "A row of links. ArrowRight and ArrowLeft move focus between them, and the current page is filled.",
      code: navigationLinksBasicCode,
      render: (h) => NavigationLinksBasic(h, {})
    },
    {
      id: "vertical",
      title: "Vertical, with sections",
      description: "A sidebar: one list with titles between the links, moved through with ArrowDown and ArrowUp.",
      code: navigationLinksVerticalCode,
      render: (h) => NavigationLinksVertical(h, {})
    },
    {
      id: "icons",
      title: "Icons and counts",
      description: "Links with an icon in front and a badge at the end.",
      code: navigationLinksIconsCode,
      render: (h) => NavigationLinksIcons(h, {})
    },
    {
      id: "segmented",
      title: "Segmented, with a disabled link",
      description: "The segmented variant puts the links on a muted track. The arrow keys skip a link with aria-disabled.",
      code: navigationLinksSegmentedCode,
      render: (h) => NavigationLinksSegmented(h, {})
    },
    {
      id: "header",
      title: "Two lists in a header",
      description: "Two lists under one parent each take a key and their own aria-label, and keep their arrow keys to themselves.",
      code: navigationLinksHeaderCode,
      render: (h) => NavigationLinksHeader(h, {}),
      layout: "stretch"
    }
  ],
  parts: [
    { name: "root", description: "The <nav> landmark. Give it an aria-label when the page has more than one." },
    { name: "list", description: "The <ul> inside the root. It carries the arrow keys." },
    { name: "item", description: "An <li> inside the list, around one link." },
    { name: "link", description: "An <a>, { element, active }. The href and the click are the consumer's." }
  ],
  props: [
    { name: "orientation", type: "\"horizontal\" | \"vertical\"", description: "Right and Left move focus between the links by default; \"vertical\" uses Down and Up." }
  ],
  dataAttributes: [
    { name: "data-active", description: "On the active link, which also gets aria-current=\"page\"." }
  ]
}
