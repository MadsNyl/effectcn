import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/positioning.ts?code"
import { PositioningArrow } from "./examples/PositioningArrow.ts"
import positioningArrowCode from "./examples/PositioningArrow.ts?code"
import { PositioningBasic } from "./examples/PositioningBasic.ts"
import positioningBasicCode from "./examples/PositioningBasic.ts?code"
import { PositioningCollision } from "./examples/PositioningCollision.ts"
import positioningCollisionCode from "./examples/PositioningCollision.ts?code"
import { PositioningPlace } from "./examples/PositioningPlace.ts"
import positioningPlaceCode from "./examples/PositioningPlace.ts?code"
import { PositioningPlayground } from "./examples/PositioningPlayground.ts"
import positioningPlaygroundCode from "./examples/PositioningPlayground.ts?code"
import { PositioningPoint } from "./examples/PositioningPoint.ts"
import positioningPointCode from "./examples/PositioningPoint.ts?code"

export const entry: ComponentEntry = {
  slug: "positioning",
  name: "Positioning",
  description:
    "Places a popup against an anchor, keeps it inside a boundary, and reports where it ended up: for a popup the kit doesn't have.",
  kind: "module",
  source,
  examples: [
    {
      id: "basic",
      title: "A hand-built popup",
      description: "A manual popover placed by the TrackPosition mount, which keeps it at the button as the page scrolls.",
      code: positioningBasicCode,
      render: (h) => PositioningBasic(h, {})
    },
    {
      id: "playground",
      title: "Side and align",
      description: "Six sides, three alignments and an offset. The popup is drawn in place with topLayer: false.",
      code: positioningPlaygroundCode,
      render: (h) => PositioningPlayground(h, {})
    },
    {
      id: "collision",
      title: "Collisions",
      description: "Scroll the box: the popup flips to the other side, slides over the anchor, or stays and is clipped.",
      code: positioningCollisionCode,
      render: (h) => PositioningCollision(h, {})
    },
    {
      id: "arrow",
      title: "With an arrow",
      description: "The mount measures the arrow by its id and arrowStyle puts it at the anchor's middle.",
      code: positioningArrowCode,
      render: (h) => PositioningArrow(h, {})
    },
    {
      id: "point",
      title: "At the pointer",
      description: "The anchor is a rectangle instead of an element: a menu where the right-click landed.",
      code: positioningPointCode,
      render: (h) => PositioningPoint(h, {})
    },
    {
      id: "place",
      title: "place()",
      description: "The pure function under the mount: rectangles and options in, a position out, with no DOM.",
      code: positioningPlaceCode,
      render: (h) => PositioningPlace(h, {})
    }
  ],
  parts: [
    { name: "place(input)", description: "Pure: anchor, popup, arrow and boundary rectangles and options in, a position, side and align out." },
    { name: "TrackPosition(args)", description: "A stream mount for the positioner. It writes left and top inline and reports a Placement when it changes." },
    { name: "trackArgs(props, popup)", description: "Builds the mount's args from positioning props and the popup's own defaults and anchor selector." },
    { name: "resolveOptions(props, defaults)", description: "Fills in the defaults of the positioning props, for place." },
    { name: "positionerStyle(method)", description: "The inline style a positioner needs before the mount places it." },
    { name: "arrowStyle(side)", description: "The inline style that puts an arrow where the mount measured it." },
    { name: "PositionerFields", description: "The positioning props as Schema fields, to spread into a component's props." },
    { name: "Placement", description: "Schema of what the mount reports: side, align, anchorHidden, arrowUncentered." }
  ],
  props: [
    { name: "side", type: "\"top\" | \"bottom\" | \"left\" | \"right\" | \"inline-start\" | \"inline-end\"", description: "The side of the anchor the popup shows on." },
    { name: "align", type: "\"start\" | \"center\" | \"end\"", description: "How the popup lines up with the anchor along that side. \"center\" by default." },
    { name: "sideOffset", type: "number", description: "The gap between the anchor and the popup, in pixels." },
    { name: "alignOffset", type: "number", description: "Pixels the popup moves along the side." },
    { name: "collisionAvoidance", type: "{ side?, align?, fallbackAxisSide? }", description: "What happens when the popup doesn't fit: \"flip\", \"shift\" or \"none\" for each." },
    { name: "collisionBoundary", type: "\"clipping-ancestors\" | { id } | Rect", description: "The area the popup keeps inside. The viewport by default." },
    { name: "collisionPadding", type: "number | { top?, right?, bottom?, left? }", description: "Pixels kept from the boundary's edges. 5 by default." },
    { name: "sticky", type: "boolean", description: "The popup stays in view when the anchor scrolls out of it." },
    { name: "arrowPadding", type: "number", description: "Pixels kept between the arrow and the popup's corners. 5 by default." },
    { name: "positionMethod", type: "\"absolute\" | \"fixed\"", description: "The CSS position of the positioner." },
    { name: "anchor", type: "string | Rect", description: "The id of an element, or a rectangle in the viewport, to place against instead." },
    { name: "topLayer", type: "boolean", description: "false draws the positioner in place, so an ancestor's overflow and stacking apply." },
    { name: "disableAnchorTracking", type: "boolean", description: "Place the popup only when it opens, the window resizes or its size changes." }
  ],
  events: [
    { name: "Placement", description: "Reported by TrackPosition when it starts, then whenever side, align, anchorHidden or arrowUncentered changes." }
  ],
  dataAttributes: [
    { name: "left / top", description: "Written inline on the positioner: the position." },
    { name: "--anchor-width / --anchor-height", description: "The anchor's size." },
    { name: "--available-width / --available-height", description: "The space between the anchor and the boundary's edge, for a max-height." },
    { name: "--transform-origin", description: "The point on the anchor the popup grows from." },
    { name: "data-side / data-align", description: "Written by you from the Placement the mount reports (the Positioner helper does it)." },
    { name: "data-anchor-hidden", description: "Likewise, while the anchor is scrolled or clipped out of view." }
  ]
}
