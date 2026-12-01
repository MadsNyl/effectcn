import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/scroll-area.ts?code"
import { ScrollAreaAlwaysVisible } from "./examples/ScrollAreaAlwaysVisible.ts"
import scrollAreaAlwaysVisibleCode from "./examples/ScrollAreaAlwaysVisible.ts?code"
import { ScrollAreaBoth } from "./examples/ScrollAreaBoth.ts"
import scrollAreaBothCode from "./examples/ScrollAreaBoth.ts?code"
import { ScrollAreaCard } from "./examples/ScrollAreaCard.ts"
import scrollAreaCardCode from "./examples/ScrollAreaCard.ts?code"
import { ScrollAreaFade } from "./examples/ScrollAreaFade.ts"
import scrollAreaFadeCode from "./examples/ScrollAreaFade.ts?code"
import { ScrollAreaHorizontal } from "./examples/ScrollAreaHorizontal.ts"
import scrollAreaHorizontalCode from "./examples/ScrollAreaHorizontal.ts?code"
import { ScrollAreaVertical } from "./examples/ScrollAreaVertical.ts"
import scrollAreaVerticalCode from "./examples/ScrollAreaVertical.ts?code"

export const entry: ComponentEntry = {
  slug: "scroll-area",
  name: "ScrollArea",
  description: "A native scroll container with custom scrollbars, overflow state and edge-fade CSS variables.",
  kind: "component",
  source,
  examples: [
    {
      id: "vertical",
      title: "Vertical list",
      description: "A list of releases. The scrollbar shows on hover and while scrolling.",
      code: scrollAreaVerticalCode,
      render: (h) => ScrollAreaVertical(h, {})
    },
    {
      id: "horizontal",
      title: "Horizontal gallery",
      description: "A row of cards behind a horizontal scrollbar.",
      code: scrollAreaHorizontalCode,
      render: (h) => ScrollAreaHorizontal(h, {})
    },
    {
      id: "both",
      title: "Both axes",
      description: "A wide table with two scrollbars and the corner where they meet.",
      code: scrollAreaBothCode,
      render: (h) => ScrollAreaBoth(h, {})
    },
    {
      id: "fade",
      title: "Edge fade",
      description: "A mask built from the kit's overflow variables fades only the edges with more content beyond them.",
      code: scrollAreaFadeCode,
      render: (h) => ScrollAreaFade(h, {})
    },
    {
      id: "card",
      title: "In a card",
      description: "A list of notifications that scrolls between a card's header and footer.",
      code: scrollAreaCardCode,
      render: (h) => ScrollAreaCard(h, {})
    },
    {
      id: "always-visible",
      title: "Always visible",
      description: "A scrollbar that stays mounted and visible, and a hint read from the overflow state.",
      code: scrollAreaAlwaysVisibleCode,
      render: (h) => ScrollAreaAlwaysVisible(h, {})
    }
  ],
  parts: [
    { name: "root", description: "The <div> frame, position: relative." },
    { name: "viewport", description: "The <div> that scrolls. Focusable while the content overflows." },
    { name: "content", description: "The <div> around the content, which the kit measures." },
    { name: "scrollbar({ element, thumb, orientation?, keepMounted? })", description: "The track with its thumb inside. undefined while that axis doesn't overflow, unless keepMounted." },
    { name: "corner", description: "The <div> where two scrollbars meet. undefined unless both axes overflow." },
    { name: "hasOverflowX, overflowYEnd, scrolling, hovering ...", description: "Plain values for markup that depends on the state." }
  ],
  props: [
    { name: "overflowEdgeThreshold", type: "number | { xStart?, xEnd?, yStart?, yEnd? }", description: "Pixels that must be scrolled past before an overflow edge attribute applies." }
  ],
  dataAttributes: [
    { name: "data-has-overflow-x / data-has-overflow-y", description: "On root, viewport, content and scrollbar while that axis overflows." },
    { name: "data-overflow-x-start / -x-end / -y-start / -y-end", description: "While there is content beyond that edge." },
    { name: "data-scrolling", description: "While the user scrolls. Per axis on a scrollbar and its thumb." },
    { name: "data-hovering", description: "On a scrollbar while the pointer is over the scroll area." },
    { name: "data-orientation", description: "\"vertical\" or \"horizontal\", on a scrollbar and its thumb." },
    { name: "--scroll-area-overflow-x-start / -x-end / -y-start / -y-end", description: "CSS variables on the viewport: the distance to each edge in px." },
    { name: "--scroll-area-thumb-height / --scroll-area-thumb-width", description: "CSS variables on a scrollbar: the size of its thumb." },
    { name: "--scroll-area-corner-width / --scroll-area-corner-height", description: "CSS variables on the root: the size of the corner." }
  ]
}
