import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/drawer.ts?code"
import { DrawerBasic } from "./examples/DrawerBasic.ts"
import drawerBasicCode from "./examples/DrawerBasic.ts?code"
import { DrawerForm } from "./examples/DrawerForm.ts"
import drawerFormCode from "./examples/DrawerForm.ts?code"
import { DrawerNested } from "./examples/DrawerNested.ts"
import drawerNestedCode from "./examples/DrawerNested.ts?code"
import { DrawerProviderIndent } from "./examples/DrawerProviderIndent.ts"
import drawerProviderIndentCode from "./examples/DrawerProviderIndent.ts?code"
import { DrawerSides } from "./examples/DrawerSides.ts"
import drawerSidesCode from "./examples/DrawerSides.ts?code"
import { DrawerSnapPoints } from "./examples/DrawerSnapPoints.ts"
import drawerSnapPointsCode from "./examples/DrawerSnapPoints.ts?code"

export const entry: ComponentEntry = {
  slug: "drawer",
  name: "Drawer",
  description: "A panel that slides in from an edge of the screen and is swiped away, with snap points and nesting.",
  kind: "component",
  source,
  examples: [
    {
      id: "basic",
      title: "Bottom sheet",
      description: "Swipe it down, press Escape or press outside to dismiss it.",
      code: drawerBasicCode,
      render: (h) => DrawerBasic(h, {})
    },
    {
      id: "sides",
      title: "Sides",
      description: "swipeDirection is the edge the drawer sits on and the way a swipe dismisses it.",
      code: drawerSidesCode,
      render: (h) => DrawerSides(h, {})
    },
    {
      id: "snap-points",
      title: "Snap points",
      description: "The sheet rests at 180px, half and full height. The handle is the snapTrigger.",
      code: drawerSnapPointsCode,
      render: (h) => DrawerSnapPoints(h, {})
    },
    {
      id: "nested",
      title: "Nested",
      description: "A drawer inside another's popup. The outer one steps back using --nested-drawers.",
      code: drawerNestedCode,
      render: (h) => DrawerNested(h, {})
    },
    {
      id: "provider",
      title: "DrawerProvider",
      description: "The page behind scales back like under a native sheet. Shown in place, inside a frame.",
      code: drawerProviderIndentCode,
      render: (h) => DrawerProviderIndent(h, {})
    },
    {
      id: "form",
      title: "Side panel with a form",
      description: "A drawer on the right holding a filter form whose draft is applied on submit.",
      code: drawerFormCode,
      render: (h) => DrawerForm(h, {})
    }
  ],
  parts: [
    { name: "trigger", description: "A <button> that opens the drawer." },
    { name: "swipeArea", description: "A <div> outside the portal that a swipe opens the drawer from. Takes { element, swipeDirection, disabled }." },
    { name: "portal", description: "The <div> in the top layer, around the parts below." },
    { name: "backdrop", description: "A <div> that covers the page. It sets --drawer-swipe-progress." },
    { name: "viewport", description: "A <div> that positions the popup." },
    { name: "popup", description: "A <div> with the drawer's content, which a swipe moves." },
    { name: "content", description: "A <div> inside the popup where a mouse drag selects text instead of swiping." },
    { name: "snapTrigger", description: "A <button> that moves the drawer to its next snap point." },
    { name: "snapStatus", description: "A <div> live region for the current snap point." },
    { name: "title, description, close, initialFocus, finalFocus", description: "As for a Dialog." },
    { name: "indent (DrawerProvider)", description: "A <div> around the page, with data-active while a drawer below the provider is open." },
    { name: "indentBackground (DrawerProvider)", description: "A <div> behind the indent." }
  ],
  props: [
    { name: "open", type: "boolean", description: "Whether the drawer shows. Required: the consumer owns it." },
    { name: "swipeDirection", type: "\"up\" | \"down\" | \"left\" | \"right\"", description: "The direction a swipe dismisses the drawer in, and so its edge. \"down\" by default." },
    { name: "snapPoints", type: "Array<number | string>", description: "The heights the drawer rests at, lowest first: a fraction of the viewport up to 1, pixels, or \"320px\" / \"20rem\"." },
    { name: "snapPoint", type: "number | string | null", description: "The snap point the drawer rests at, controlled like open." },
    { name: "snapToSequentialPoints", type: "boolean", description: "A fast swipe doesn't skip snap points." },
    { name: "modal", type: "boolean | \"trap-focus\"", description: "As for a Dialog. true by default." },
    { name: "topLayer", type: "boolean", description: "false draws the drawer in place, sliding in from an edge of the element its viewport fills." },
    { name: "virtualKeyboard", type: "boolean", description: "The viewport follows the software keyboard." }
  ],
  events: [
    { name: "RequestedOpen", description: "Carries the trigger's id and the reason: trigger-press or swipe." },
    { name: "RequestedClose", description: "Carries the reason: a Dialog's reasons, or swipe." },
    { name: "Snapped", description: "A swipe or the snapTrigger asks for another snap point. Carries snapPoint." },
    { name: "Settled", description: "The transitions of an open or a close finished." }
  ],
  dataAttributes: [
    { name: "data-swipe-direction", description: "On the popup: up, down, left or right." },
    { name: "data-swiping", description: "On the popup and backdrop while a swipe runs." },
    { name: "data-swipe-dismiss", description: "On the popup and backdrop while a swipe's close runs." },
    { name: "data-expanded", description: "On the popup at the snap point 1." },
    { name: "data-nested-drawer-open", description: "On the popup while a nested drawer is open. --nested-drawers counts them." },
    { name: "data-starting-style / data-ending-style", description: "As for a Dialog, on the backdrop, viewport and popup." },
    { name: "--drawer-swipe-movement-x / -y", description: "On the popup: how far a swipe has moved it." },
    { name: "--drawer-snap-point-offset", description: "On the popup: how far below its full height it rests." },
    { name: "--drawer-swipe-progress", description: "On the backdrop and the indent: 0 when open, 1 when swiped away." },
    { name: "data-active / data-inactive", description: "On the provider's indent and indentBackground." }
  ]
}
