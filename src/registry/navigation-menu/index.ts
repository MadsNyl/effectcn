import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/navigation-menu.ts?code"
import { NavigationMenuBasic } from "./examples/NavigationMenuBasic.ts"
import navigationMenuBasicCode from "./examples/NavigationMenuBasic.ts?code"
import { NavigationMenuHeader } from "./examples/NavigationMenuHeader.ts"
import navigationMenuHeaderCode from "./examples/NavigationMenuHeader.ts?code"
import { NavigationMenuIcons } from "./examples/NavigationMenuIcons.ts"
import navigationMenuIconsCode from "./examples/NavigationMenuIcons.ts?code"
import { NavigationMenuSegmented } from "./examples/NavigationMenuSegmented.ts"
import navigationMenuSegmentedCode from "./examples/NavigationMenuSegmented.ts?code"
import { NavigationMenuVertical } from "./examples/NavigationMenuVertical.ts"
import navigationMenuVerticalCode from "./examples/NavigationMenuVertical.ts?code"

export const entry: ComponentEntry = {
  slug: "navigation-menu",
  name: "NavigationMenu",
  description: "A navigation landmark with a list of links, where the link to the page being shown is marked as current.",
  kind: "component",
  source,
  examples: [
    {
      id: "basic",
      title: "Basic",
      description: "A row of links. ArrowRight and ArrowLeft move focus between them, and the current page is filled.",
      code: navigationMenuBasicCode,
      render: (h) => NavigationMenuBasic(h, {})
    },
    {
      id: "vertical",
      title: "Vertical, with sections",
      description: "A sidebar: one list with titles between the links, moved through with ArrowDown and ArrowUp.",
      code: navigationMenuVerticalCode,
      render: (h) => NavigationMenuVertical(h, {})
    },
    {
      id: "icons",
      title: "Icons and counts",
      description: "Links with an icon in front and a badge at the end.",
      code: navigationMenuIconsCode,
      render: (h) => NavigationMenuIcons(h, {})
    },
    {
      id: "segmented",
      title: "Segmented, with a disabled link",
      description: "The segmented variant puts the links on a muted track. The arrow keys skip a link with aria-disabled.",
      code: navigationMenuSegmentedCode,
      render: (h) => NavigationMenuSegmented(h, {})
    },
    {
      id: "header",
      title: "Two menus in a header",
      description: "Two menus under one parent each take a key and their own aria-label, and keep their arrow keys to themselves.",
      code: navigationMenuHeaderCode,
      render: (h) => NavigationMenuHeader(h, {}),
      layout: "stretch"
    }
  ],
  parts: [
    { name: "root", description: "The <nav> landmark. Give it an aria-label when the page has more than one." },
    { name: "list", description: "The <ul> inside the root. It carries the arrow keys." },
    { name: "item", description: "An <li> inside the list, around one link." },
    { name: "link", description: "An <a>, { element, active, closeOnClick }. The href and the click are the consumer's." },
    { name: "trigger", description: "A <button> in an item, { element, value, disabled }, that opens its panel." },
    { name: "portal / positioner / popup / viewport", description: "The panel's popup: the portal returns undefined while no panel shows; draw the open item's panel, navigationMenu.value, inside the viewport." }
  ],
  props: [
    { name: "value", type: "string | null", description: "The value of the trigger whose panel is open, or null. Required: keep it in the Model." },
    { name: "orientation", type: "\"horizontal\" | \"vertical\"", description: "Right and Left move focus between the links by default; \"vertical\" uses Down and Up." }
  ],
  events: [
    { name: "RequestedOpen", description: "Asks for the panel of the trigger with value to open, with the reason." },
    { name: "RequestedClose", description: "Asks for the open panel to close: escape-key, focus-out, outside-press, link-press, trigger-press or trigger-hover." },
    { name: "Settled", description: "The popup's transitions ended after it opened or closed. Following a link is the browser's and the router's." }
  ],
  dataAttributes: [
    { name: "data-active", description: "On the active link, which also gets aria-current=\"page\"." },
    { name: "data-popup-open", description: "On a trigger while its panel is open." },
    { name: "data-open / data-closed / data-starting-style / data-ending-style", description: "On the popup while it shows, enters and exits." }
  ]
}
