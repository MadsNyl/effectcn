import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/toast.ts?code"
import { ToastAction } from "./examples/ToastAction.ts"
import toastActionCode from "./examples/ToastAction.ts?code"
import { ToastBasic } from "./examples/ToastBasic.ts"
import toastBasicCode from "./examples/ToastBasic.ts?code"
import { ToastInPlace } from "./examples/ToastInPlace.ts"
import toastInPlaceCode from "./examples/ToastInPlace.ts?code"
import { ToastPositions } from "./examples/ToastPositions.ts"
import toastPositionsCode from "./examples/ToastPositions.ts?code"
import { ToastPromise } from "./examples/ToastPromise.ts"
import toastPromiseCode from "./examples/ToastPromise.ts?code"
import { ToastStacked } from "./examples/ToastStacked.ts"
import toastStackedCode from "./examples/ToastStacked.ts?code"
import { ToastTypes } from "./examples/ToastTypes.ts"
import toastTypesCode from "./examples/ToastTypes.ts?code"

export const entry: ComponentEntry = {
  slug: "toast",
  name: "Toast",
  description:
    "A stack of short notifications that any component below the provider posts to, and that leave on their own.",
  kind: "component",
  source,
  examples: [
    {
      id: "basic",
      title: "Basic",
      description: "A component below the provider sends RequestedAdd from its update. The toast closes after 5 seconds.",
      code: toastBasicCode,
      render: (h) => ToastBasic(h, {})
    },
    {
      id: "types",
      title: "Types",
      description: "The toast's type shows as data-type on every part, here for the icon. The error is a high-priority alert.",
      code: toastTypesCode,
      render: (h) => ToastTypes(h, {})
    },
    {
      id: "action",
      title: "With an action",
      description: "Composed from the parts instead of Toaster: Undo restores the file and closes the toast.",
      code: toastActionCode,
      render: (h) => ToastAction(h, {})
    },
    {
      id: "promise",
      title: "Loading, then done",
      description: "A loading toast stays until a RequestedUpdate with the same id gives it its result.",
      code: toastPromiseCode,
      render: (h) => ToastPromise(h, {})
    },
    {
      id: "positions",
      title: "Positions",
      description: "The viewport is placed by its classes, so the position option moves the stack to any corner.",
      code: toastPositionsCode,
      render: (h) => ToastPositions(h, {})
    },
    {
      id: "stacked",
      title: "Stacked",
      description: "Toasts that never time out, four at a time. The stack expands under the pointer or keyboard focus.",
      code: toastStackedCode,
      render: (h) => ToastStacked(h, {})
    },
    {
      id: "in-place",
      title: "In place",
      description: "With topLayer: false the viewport is an ordinary element, clipped by the card it is drawn in.",
      code: toastInPlaceCode,
      render: (h) => ToastInPlace(h, {})
    }
  ],
  parts: [
    { name: "viewport", description: "<div>: the landmark region that holds the toasts. A manual popover in the top layer." },
    { name: "root", description: "<div>: one toast. Takes { element, toast }, as every part below, and keys the element by the toast's id." },
    { name: "content", description: "<div> inside the root, for the visible content." },
    { name: "title", description: "Any element: the toast's label." },
    { name: "description", description: "Any element: the toast's description." },
    { name: "action", description: "<button> for the consumer's own action." },
    { name: "close", description: "<button> that closes the toast." },
    { name: "toasts", description: "The toasts to draw, newest first, closing and limited ones included." },
    { name: "expanded", description: "Whether the pointer is on the viewport or keyboard focus is in it." }
  ],
  props: [
    { name: "timeout", type: "number", description: "Milliseconds before a toast without its own timeout closes. 5000 by default, 0 keeps toasts until they are closed." },
    { name: "limit", type: "number", description: "How many toasts show at once, 3 by default. Older ones stay in the list, limited and inert." },
    { name: "topLayer", type: "boolean", description: "false draws the viewport in place instead of as a popover in the top layer." },
    { name: "toast.id", type: "string", description: "Picked by the sender, so a later RequestedUpdate or RequestedClose can name the toast." },
    { name: "toast.title / description", type: "string", description: "The text the consumer draws, and the toast's accessible name and description." },
    { name: "toast.type", type: "string", description: "Any string, shown as data-type. \"loading\" never times out." },
    { name: "toast.timeout", type: "number", description: "This toast's own timeout in milliseconds." },
    { name: "toast.priority", type: "\"low\" | \"high\"", description: "\"high\" announces the toast at once, as an alert." }
  ],
  events: [
    { name: "Dismissed", description: "The user closed the toast id with its close part or Escape, or its timeout ran out." },
    { name: "$.send RequestedAdd", description: "{ toast }: shows a toast, or replaces the one that shows with the same id." },
    { name: "$.send RequestedUpdate", description: "{ id, ...changes }: changes the fields it names on a toast that shows." },
    { name: "$.send RequestedClose", description: "{ id }: closes a toast, without a Dismissed." }
  ],
  dataAttributes: [
    { name: "data-expanded", description: "On viewport, root and content while the stack is expanded." },
    { name: "data-type", description: "On root, title, description, action and close: the toast's type." },
    { name: "data-starting-style", description: "On root until the toast is first measured." },
    { name: "data-ending-style", description: "On root while the toast plays its exit." },
    { name: "data-limited", description: "On root: the toast is past the provider's limit." },
    { name: "data-behind", description: "On content: every toast but the front one." },
    { name: "--toast-index", description: "On root: the toast's place from the front." },
    { name: "--toast-offset-y", description: "On root: the height of the toasts in front of it." },
    { name: "--toast-height", description: "On root: its own measured height." },
    { name: "--toast-frontmost-height", description: "On viewport: the front toast's height." }
  ]
}
