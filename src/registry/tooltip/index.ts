import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/tooltip.ts?code"
import { TooltipBasic } from "./examples/TooltipBasic.ts"
import tooltipBasicCode from "./examples/TooltipBasic.ts?code"
import { TooltipDelay } from "./examples/TooltipDelay.ts"
import tooltipDelayCode from "./examples/TooltipDelay.ts?code"
import { TooltipDisabledButton } from "./examples/TooltipDisabledButton.ts"
import tooltipDisabledButtonCode from "./examples/TooltipDisabledButton.ts?code"
import { TooltipProviderToolbar } from "./examples/TooltipProviderToolbar.ts"
import tooltipProviderToolbarCode from "./examples/TooltipProviderToolbar.ts?code"
import { TooltipRich } from "./examples/TooltipRich.ts"
import tooltipRichCode from "./examples/TooltipRich.ts?code"
import { TooltipSides } from "./examples/TooltipSides.ts"
import tooltipSidesCode from "./examples/TooltipSides.ts?code"

export const entry: ComponentEntry = {
  slug: "tooltip",
  name: "Tooltip",
  description: "A short visual label shown while its trigger is hovered or focused with the keyboard.",
  kind: "component",
  source,
  examples: [
    {
      id: "basic",
      title: "Basic",
      description: "Opens after 600 ms of hover, or at once on keyboard focus.",
      code: tooltipBasicCode,
      render: (h) => TooltipBasic(h, {})
    },
    {
      id: "sides",
      title: "Sides",
      description: "The side prop, with one Model field for which tooltip is open.",
      code: tooltipSidesCode,
      render: (h) => TooltipSides(h, {})
    },
    {
      id: "provider",
      title: "TooltipProvider",
      description: "In a group, once one tooltip has shown, its neighbours open without their delay.",
      code: tooltipProviderToolbarCode,
      render: (h) => TooltipProviderToolbar(h, {})
    },
    {
      id: "delay",
      title: "Delays",
      description: "delay before it opens and closeDelay before it closes.",
      code: tooltipDelayCode,
      render: (h) => TooltipDelay(h, {})
    },
    {
      id: "disabled-button",
      title: "On a disabled button",
      description: "A Button that stays focusable while disabled can still explain itself.",
      code: tooltipDisabledButtonCode,
      render: (h) => TooltipDisabledButton(h, {})
    },
    {
      id: "rich",
      title: "Rich content",
      description: "The pointer can move onto the popup, so it can hold more than a label.",
      code: tooltipRichCode,
      render: (h) => TooltipRich(h, {})
    }
  ],
  parts: [
    { name: "trigger", description: "The <button> or <a href> the tooltip describes." },
    { name: "positioner", description: "A <div>, a manual popover placed by the tooltip. sideOffset is its padding." },
    { name: "popup", description: "A <div> inside the positioner." },
    { name: "arrow", description: "A <div> inside the popup that points at the trigger. Optional." }
  ],
  props: [
    { name: "open", type: "boolean", description: "Whether the tooltip shows. Required: the consumer owns it." },
    { name: "disabled", type: "boolean", description: "The tooltip never shows and emits nothing. The trigger stays enabled." },
    { name: "delay", type: "number", description: "Milliseconds the pointer rests on the trigger before it opens, 600 by default." },
    { name: "closeDelay", type: "number", description: "Milliseconds after the pointer leaves before it closes, 0 by default." },
    { name: "closeOnClick", type: "boolean", description: "Whether activating the trigger closes the tooltip, true by default." },
    { name: "disableHoverablePopup", type: "boolean", description: "The pointer on the popup doesn't keep the tooltip open." },
    { name: "describesTrigger", type: "boolean", description: "Makes the popup the trigger's accessible description." },
    { name: "side", type: "\"top\" | \"bottom\" | \"left\" | \"right\" | \"inline-start\" | \"inline-end\"", description: "The side of the trigger the popup shows on." },
    { name: "align", type: "\"start\" | \"center\" | \"end\"", description: "How the popup lines up with the trigger along that side. \"center\" by default." },
    { name: "sideOffset", type: "number", description: "The gap between the trigger and the popup, in pixels." },
    { name: "alignOffset", type: "number", description: "Pixels the popup moves along the side." },
    { name: "collisionPadding", type: "number", description: "Pixels kept from the viewport's edges, 5 by default." },
    { name: "positionMethod", type: "\"absolute\" | \"fixed\"", description: "\"absolute\" by default, which scrolls with the page." },
    { name: "timeout (TooltipProvider)", type: "number", description: "Milliseconds after the last tooltip closes during which another opens at once, 400 by default." }
  ],
  events: [
    { name: "RequestedOpen", description: "After the hover delay, or when the trigger receives keyboard focus." },
    { name: "RequestedClose", description: "The pointer left, focus moved away, the trigger was activated, or Escape or a press outside." }
  ],
  dataAttributes: [
    { name: "data-popup-open", description: "On the trigger while the tooltip shows." },
    { name: "data-open / data-closed", description: "On the positioner, popup and arrow." },
    { name: "data-side / data-align", description: "On the positioner, popup and arrow: where the popup ended up." },
    { name: "data-instant", description: "On the popup and arrow: focus, dismiss or delay, for a change that should skip its transition." },
    { name: "data-anchor-hidden", description: "On the positioner while the trigger is scrolled out of view." },
    { name: "--transform-origin", description: "On the positioner: the point on the trigger the popup grows from." }
  ]
}
