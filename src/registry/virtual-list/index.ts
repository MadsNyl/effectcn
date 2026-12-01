import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/virtual-list.ts?code"
import { VirtualListBasic } from "./examples/VirtualListBasic.ts"
import virtualListBasicCode from "./examples/VirtualListBasic.ts?code"
import { VirtualListChat } from "./examples/VirtualListChat.ts"
import virtualListChatCode from "./examples/VirtualListChat.ts?code"
import { VirtualListGrid } from "./examples/VirtualListGrid.ts"
import virtualListGridCode from "./examples/VirtualListGrid.ts?code"
import { VirtualListScrollTo } from "./examples/VirtualListScrollTo.ts"
import virtualListScrollToCode from "./examples/VirtualListScrollTo.ts?code"
import { VirtualListTable } from "./examples/VirtualListTable.ts"
import virtualListTableCode from "./examples/VirtualListTable.ts?code"
import { VirtualListVariable } from "./examples/VirtualListVariable.ts"
import virtualListVariableCode from "./examples/VirtualListVariable.ts?code"

export const entry: ComponentEntry = {
  slug: "virtual-list",
  name: "VirtualList",
  description:
    "A list that renders only the items near the visible part of its scroll container, and leaves room for the rest.",
  kind: "component",
  source,
  examples: [
    {
      id: "basic",
      title: "Ten thousand rows",
      description: "A few dozen elements stand for 10,000 rows. With measure: false every row is exactly itemSize tall.",
      code: virtualListBasicCode,
      render: (h) => VirtualListBasic(h, {})
    },
    {
      id: "variable",
      title: "Measured heights",
      description: "Rows of any height: itemSize is the estimate until a row renders and is measured.",
      code: virtualListVariableCode,
      render: (h) => VirtualListVariable(h, {})
    },
    {
      id: "grid",
      title: "Grid",
      description: "The list is a CSS grid. The columns are read from the rendered boxes, so they follow the width.",
      code: virtualListGridCode,
      render: (h) => VirtualListGrid(h, {})
    },
    {
      id: "chat",
      title: "Chat log",
      description: "followEnd keeps new messages in view while you are at the end. Scroll up and it leaves you where you are.",
      code: virtualListChatCode,
      render: (h) => VirtualListChat(h, {})
    },
    {
      id: "scroll-to",
      title: "Scroll to an item",
      description: "scrollTo takes an index, a key, an offset or the end, and an align. A new id repeats a request.",
      code: virtualListScrollToCode,
      render: (h) => VirtualListScrollTo(h, {})
    },
    {
      id: "table",
      title: "Table body",
      description: "A <tbody> list with a sticky header. Rows carry aria-rowindex, counted after the header row.",
      code: virtualListTableCode,
      render: (h) => VirtualListTable(h, {})
    }
  ],
  parts: [
    { name: "viewport", description: "<div>, <ul> or <ol>: the element that scrolls. Leave it out and the list scrolls with scrollContainer or the page." },
    { name: "table", description: "<table> around a <tbody> list, or a grid <div>: sets aria-rowcount." },
    { name: "list", description: "<div>, <ul>, <ol> or <tbody>: holds the items and carries the mount." },
    { name: "item", description: "<div>, <li> or <tr>: takes { element, index }. Key the element by the item's own id." },
    { name: "items", description: "The indices to render, in order." },
    { name: "atStart / atEnd", description: "Whether the list is scrolled to its start and to its end." },
    { name: "scrolling", description: "Whether the list is scrolling, for rows that skip costly content meanwhile." }
  ],
  props: [
    { name: "count", type: "number", description: "How many items the list has. Ignored when keys is passed." },
    { name: "itemSize", type: "number", description: "The height of an item in pixels until it is measured, or always with measure: false." },
    { name: "keys", type: "string[]", description: "A stable key per item. Sizes are kept by key, and items added before the visible ones leave them in place." },
    { name: "measure", type: "boolean", description: "Whether to measure the rendered items. true by default." },
    { name: "sizes", type: "number[]", description: "The height of each item by index, in place of itemSize." },
    { name: "overscan", type: "number", description: "Rows rendered on each side of the visible ones. 3 by default." },
    { name: "initialCount", type: "number", description: "Items rendered before the list is measured, as on the server." },
    { name: "scrollTo", type: "{ target, align?, id? }", description: "Scrolls to an Index, Key, Offset or End target once it is rendered." },
    { name: "followEnd", type: "boolean | { threshold }", description: "Keeps the end in view as the list grows while the user is there." },
    { name: "contentAlignment", type: "\"start\" | \"end\"", description: "Where a list shorter than its viewport sits." },
    { name: "layout", type: "\"flow\" | \"absolute\"", description: "\"absolute\" places each item with a transform in a single lane." },
    { name: "scrollContainer", type: "\"nearest\" | { selector }", description: "The element that scrolls when no viewport part is applied." },
    { name: "reserveStart", type: "number", description: "Space held above the first item while earlier items load." },
    { name: "firstPosition / setSize", type: "number", description: "Where the items sit in a larger set, for aria-posinset and aria-rowindex." },
    { name: "trackScroll", type: "boolean", description: "Emits Scrolled for every change of the scroll offset." }
  ],
  events: [
    { name: "Scrolled", description: "{ first, last, atStart, atEnd, scrolling, offset, height, length }: the visible items, the edges and the position." }
  ],
  dataAttributes: [
    { name: "data-index", description: "On item: the item's index." },
    { name: "data-key", description: "On item: its key, when keys is given." },
    { name: "data-virtual-list-spacer", description: "On each spacer row a <tbody> list adds." }
  ]
}
