import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/popover.ts?code"
import { PopoverWithArrow } from "./examples/PopoverWithArrow.ts"
import popoverWithArrowCode from "./examples/PopoverWithArrow.ts?code"
import { PopoverBasic } from "./examples/PopoverBasic.ts"
import popoverBasicCode from "./examples/PopoverBasic.ts?code"
import { PopoverForm } from "./examples/PopoverForm.ts"
import popoverFormCode from "./examples/PopoverForm.ts?code"
import { PopoverHover } from "./examples/PopoverHover.ts"
import popoverHoverCode from "./examples/PopoverHover.ts?code"
import { PopoverPlacement } from "./examples/PopoverPlacement.ts"
import popoverPlacementCode from "./examples/PopoverPlacement.ts?code"
import { PopoverTriggers } from "./examples/PopoverTriggers.ts"
import popoverTriggersCode from "./examples/PopoverTriggers.ts?code"

export const entry: ComponentEntry = {
  slug: "popover",
  name: "Popover",
  description: "A popup anchored to its trigger for content the user asks for, opened by a press or by hover.",
  kind: "component",
  source,
  examples: [
    {
      id: "basic",
      title: "Basic",
      description: "Opens below its trigger, takes focus, and closes on Escape, a press outside or focus leaving.",
      code: popoverBasicCode,
      render: (h) => PopoverBasic(h, {})
    },
    {
      id: "form",
      title: "With a form",
      description: "Fields in a popover write straight to the Model.",
      code: popoverFormCode,
      render: (h) => PopoverForm(h, {})
    },
    {
      id: "placement",
      title: "Sides and alignment",
      description: "The side and align props place the popup. It flips when it doesn't fit.",
      code: popoverPlacementCode,
      render: (h) => PopoverPlacement(h, {})
    },
    {
      id: "arrow",
      title: "With an arrow",
      description: "The kit points the arrow at the trigger. The styles give it a size and a side.",
      code: popoverWithArrowCode,
      render: (h) => PopoverWithArrow(h, {})
    },
    {
      id: "hover",
      title: "Opened by hover",
      description: "openOnHover on the trigger, with its own delay and closeDelay.",
      code: popoverHoverCode,
      render: (h) => PopoverHover(h, {})
    },
    {
      id: "triggers",
      title: "Several triggers",
      description: "One popover moves between three triggers, and its viewport cross-fades the content.",
      code: popoverTriggersCode,
      render: (h) => PopoverTriggers(h, {})
    }
  ],
  parts: [
    { name: "trigger", description: "A <button> that opens the popover. Takes { element, openOnHover, delay, closeDelay, disabled }." },
    { name: "portal", description: "The <div> in the top layer, around the parts below." },
    { name: "backdrop", description: "A <div> that covers the page. Optional." },
    { name: "positioner", description: "A <div> placed next to the trigger. sideOffset is its padding." },
    { name: "popup", description: "A <div> with the dialog role and the popover's content." },
    { name: "viewport", description: "A <div> around content that changes with the trigger. Optional." },
    { name: "arrow", description: "A <div> that points at the trigger. Optional." },
    { name: "title", description: "A heading that labels the popover." },
    { name: "description", description: "A <p> that describes the popover." },
    { name: "close", description: "A <button> that asks the popover to close." }
  ],
  props: [
    { name: "open", type: "boolean", description: "Whether the popover shows. Required: the consumer owns it." },
    { name: "modal", type: "boolean | \"trap-focus\"", description: "false by default." },
    { name: "triggerId", type: "string | null", description: "The id of the trigger the popover is open for and placed against." },
    { name: "side", type: "\"top\" | \"bottom\" | \"left\" | \"right\" | \"inline-start\" | \"inline-end\"", description: "The side of the trigger the popup shows on." },
    { name: "align", type: "\"start\" | \"center\" | \"end\"", description: "How the popup lines up with the trigger along that side. \"center\" by default." },
    { name: "sideOffset", type: "number", description: "The gap between the trigger and the popup, in pixels." },
    { name: "alignOffset", type: "number", description: "Pixels the popup moves along the side." },
    { name: "collisionPadding", type: "number", description: "Pixels kept from the viewport's edges, 5 by default." },
    { name: "positionMethod", type: "\"absolute\" | \"fixed\"", description: "\"absolute\" by default, which scrolls with the page." },
    { name: "keepMounted", type: "boolean", description: "The portal stays in the page, hidden, while the popover is closed." }
  ],
  events: [
    { name: "RequestedOpen", description: "Carries the trigger's id and the reason: trigger-press or trigger-hover. Also emitted while open, when another trigger asks." },
    { name: "RequestedClose", description: "Carries the reason: a Dialog's reasons, or trigger-hover." },
    { name: "Settled", description: "The transitions of an open or a close finished." }
  ],
  dataAttributes: [
    { name: "data-popup-open", description: "On the trigger while the popover is open for it." },
    { name: "data-pressed", description: "On the trigger while the popover is open for it by a press." },
    { name: "data-open / data-closed", description: "On the backdrop, positioner, popup and arrow." },
    { name: "data-starting-style / data-ending-style", description: "On the backdrop and popup, to transition from and to." },
    { name: "data-side / data-align", description: "On the positioner, popup and arrow: where the popup ended up, after it flipped or shifted to fit." },
    { name: "data-instant", description: "On the popup: a change that should skip its transition." },
    { name: "data-uncentered", description: "On the arrow while it can't point at the trigger's middle." },
    { name: "--transform-origin", description: "On the positioner: the point on the trigger the popup grows from." },
    { name: "--anchor-width / --available-height", description: "On the positioner: the trigger's size and the room left, for a width or max-height." }
  ]
}
