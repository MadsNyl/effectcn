import type { Showcase } from "#lib/showcase"
import source from "../../ui/navigation-menu.ts?code"
import { NavigationMenuWithArrow } from "./examples/NavigationMenuWithArrow.ts"
import navigationMenuWithArrowCode from "./examples/NavigationMenuWithArrow.ts?code"
import { NavigationMenuCurrentPage } from "./examples/NavigationMenuCurrentPage.ts"
import navigationMenuCurrentPageCode from "./examples/NavigationMenuCurrentPage.ts?code"
import { NavigationMenuDisabled } from "./examples/NavigationMenuDisabled.ts"
import navigationMenuDisabledCode from "./examples/NavigationMenuDisabled.ts?code"
import { NavigationMenuHeader } from "./examples/NavigationMenuHeader.ts"
import navigationMenuHeaderCode from "./examples/NavigationMenuHeader.ts?code"
import { NavigationMenuVertical } from "./examples/NavigationMenuVertical.ts"
import navigationMenuVerticalCode from "./examples/NavigationMenuVertical.ts?code"

export const showcase: Showcase = {
  slug: "navigation-menu",
  name: "NavigationMenu",
  description: "A navigation landmark whose triggers open panels of links, one at a time, in a popup next to the trigger.",
  kind: "component",
  source,
  examples: [
    {
      id: "header",
      title: "Header with panels",
      description: "Hover a trigger or press it, or press ArrowDown on it, to open its panel. Tab goes into the panel and Escape closes it.",
      code: navigationMenuHeaderCode,
      render: (h) => NavigationMenuHeader(h, {})
    },
    {
      id: "arrow",
      title: "With an arrow",
      description: "Centred panels with an arrow that follows the open trigger.",
      code: navigationMenuWithArrowCode,
      render: (h) => NavigationMenuWithArrow(h, {})
    },
    {
      id: "vertical",
      title: "Vertical",
      description: "A sidebar whose panels open to the right. ArrowDown and ArrowUp move between the items, and ArrowRight opens a panel.",
      code: navigationMenuVerticalCode,
      render: (h) => NavigationMenuVertical(h, {})
    },
    {
      id: "disabled",
      title: "Disabled trigger",
      description: "A disabled trigger ignores presses, hover and focus.",
      code: navigationMenuDisabledCode,
      render: (h) => NavigationMenuDisabled(h, {})
    },
    {
      id: "current-page",
      title: "Current page in a panel",
      description: "The page being shown is marked inside its panel, and pressing a panel link closes the panel.",
      code: navigationMenuCurrentPageCode,
      render: (h) => NavigationMenuCurrentPage(h, {})
    }
  ],
  parts: [
    { name: "root", description: "The <nav> landmark. Give it an aria-label when the page has more than one." },
    { name: "list", description: "The <ul> inside the root. It carries the arrow keys." },
    { name: "item", description: "An <li> inside the list, around one trigger or link." },
    { name: "trigger", description: "A <button>, { element, value, disabled }, that opens the panel of the item with value." },
    { name: "link", description: "An <a> in the list or a panel, { element, active, closeOnClick }. The href is the consumer's." },
    { name: "portal", description: "The top-layer <div> around the popup. It returns undefined while no panel shows." },
    { name: "positioner", description: "The <div> placed next to the open trigger." },
    { name: "popup", description: "The panel's card, sized to the open panel with --popup-width and --popup-height." },
    { name: "viewport", description: "Inside the popup, around the open item's panel: draw the one for navigationMenu.value." },
    { name: "arrow", description: "Optional. A <div> that points at the open trigger." }
  ],
  props: [
    { name: "value", type: "string | null", description: "The value of the trigger whose panel is open, or null. Required: keep it in the Model." },
    { name: "orientation", type: "\"horizontal\" | \"vertical\"", description: "Right and Left move focus between the items by default; \"vertical\" uses Down and Up." },
    { name: "delay / closeDelay", type: "number", description: "Milliseconds the pointer rests on a trigger before it opens, and after it leaves before the panel closes. 50 by default." },
    { name: "side / align / sideOffset", type: "Positioning", description: "Where the popup shows next to the open trigger." }
  ],
  events: [
    { name: "RequestedOpen", description: "Asks for the panel of the trigger with value to open, with the reason: trigger-press, trigger-hover or list-navigation." },
    { name: "RequestedClose", description: "Asks for the open panel to close, with the reason: escape-key, focus-out, outside-press, link-press and the like." },
    { name: "Settled", description: "The popup's transitions ended after it opened or closed." }
  ],
  dataAttributes: [
    { name: "data-popup-open", description: "On a trigger while its panel is open." },
    { name: "data-disabled", description: "On a disabled trigger." },
    { name: "data-active", description: "On the active link, which also gets aria-current=\"page\"." },
    { name: "data-open / data-closed / data-starting-style / data-ending-style", description: "On the popup while it shows, enters and exits." },
    { name: "data-activation-direction", description: "On the viewport while it moves between triggers: left or right." }
  ]
}
