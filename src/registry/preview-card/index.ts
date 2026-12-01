import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/preview-card.ts?code"
import { PreviewCardBasic } from "./examples/PreviewCardBasic.ts"
import previewCardBasicCode from "./examples/PreviewCardBasic.ts?code"
import { PreviewCardDelay } from "./examples/PreviewCardDelay.ts"
import previewCardDelayCode from "./examples/PreviewCardDelay.ts?code"
import { PreviewCardSides } from "./examples/PreviewCardSides.ts"
import previewCardSidesCode from "./examples/PreviewCardSides.ts?code"
import { PreviewCardTriggers } from "./examples/PreviewCardTriggers.ts"
import previewCardTriggersCode from "./examples/PreviewCardTriggers.ts?code"
import { PreviewCardUser } from "./examples/PreviewCardUser.ts"
import previewCardUserCode from "./examples/PreviewCardUser.ts?code"

export const entry: ComponentEntry = {
  slug: "preview-card",
  name: "PreviewCard",
  description: "A card that previews what a link leads to while the link is hovered or focused.",
  kind: "component",
  source,
  examples: [
    {
      id: "basic",
      title: "Link preview",
      description: "Rest the pointer on the link, or focus it with Tab.",
      code: previewCardBasicCode,
      render: (h) => PreviewCardBasic(h, {})
    },
    {
      id: "user",
      title: "User card",
      description: "The pointer can cross to the card, so it can hold a control.",
      code: previewCardUserCode,
      render: (h) => PreviewCardUser(h, {})
    },
    {
      id: "sides",
      title: "Sides, with an arrow",
      description: "The side prop places the card, and it flips when it doesn't fit.",
      code: previewCardSidesCode,
      render: (h) => PreviewCardSides(h, {})
    },
    {
      id: "triggers",
      title: "Several links, one card",
      description: "The card moves from link to link, and its viewport cross-fades the content.",
      code: previewCardTriggersCode,
      render: (h) => PreviewCardTriggers(h, {})
    },
    {
      id: "delay",
      title: "Delays",
      description: "Each trigger has its own delay and closeDelay.",
      code: previewCardDelayCode,
      render: (h) => PreviewCardDelay(h, {})
    }
  ],
  parts: [
    { name: "trigger", description: "The <a> the card previews. Takes { element, delay, closeDelay }." },
    { name: "portal", description: "A <div> in the top layer, around the parts below. undefined while closed, unless keepMounted." },
    { name: "backdrop", description: "A <div> that covers the page. It takes no presses. Optional." },
    { name: "positioner", description: "A <div> placed next to the trigger. sideOffset is its padding." },
    { name: "popup", description: "A <div> with the card's content." },
    { name: "viewport", description: "A <div> around content that changes with the trigger. Optional." },
    { name: "arrow", description: "A <div> that points at the trigger. Optional." }
  ],
  props: [
    { name: "open", type: "boolean", description: "Whether the card shows. Required: the consumer owns it." },
    { name: "triggerId", type: "string | null", description: "The id of the trigger the card is open for and placed against." },
    { name: "side", type: "\"top\" | \"bottom\" | \"left\" | \"right\" | \"inline-start\" | \"inline-end\"", description: "The side of the trigger the popup shows on." },
    { name: "align", type: "\"start\" | \"center\" | \"end\"", description: "How the popup lines up with the trigger along that side. \"center\" by default." },
    { name: "sideOffset", type: "number", description: "The gap between the trigger and the popup, in pixels." },
    { name: "alignOffset", type: "number", description: "Pixels the popup moves along the side." },
    { name: "collisionPadding", type: "number", description: "Pixels kept from the viewport's edges, 5 by default." },
    { name: "positionMethod", type: "\"absolute\" | \"fixed\"", description: "\"absolute\" by default, which scrolls with the page." },
    { name: "keepMounted", type: "boolean", description: "The portal stays in the page, hidden, while the card is closed." }
  ],
  events: [
    { name: "RequestedOpen", description: "Carries the trigger's id and the reason: hover or keyboard focus." },
    { name: "RequestedClose", description: "Carries the reason, such as the pointer leaving, focus leaving, Escape or a press outside." },
    { name: "Settled", description: "The transitions of an open or a close finished." }
  ],
  dataAttributes: [
    { name: "data-popup-open", description: "On the trigger while the card is open for it." },
    { name: "data-open / data-closed", description: "On the backdrop, positioner, popup and arrow." },
    { name: "data-starting-style / data-ending-style", description: "On the backdrop and popup, to transition from and to." },
    { name: "data-side / data-align", description: "On the positioner, popup and arrow: where the popup ended up, after it flipped or shifted to fit." },
    { name: "data-instant", description: "On the popup: a change that should skip its transition." },
    { name: "data-uncentered", description: "On the arrow while it can't point at the trigger's middle." },
    { name: "--transform-origin", description: "On the positioner: the point on the trigger the popup grows from." },
    { name: "--anchor-width / --available-height", description: "On the positioner: the trigger's size and the room left, for a width or max-height." }
  ]
}
