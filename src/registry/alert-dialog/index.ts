import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/alert-dialog.ts?code"
import { AlertDialogAsync } from "./examples/AlertDialogAsync.ts"
import alertDialogAsyncCode from "./examples/AlertDialogAsync.ts?code"
import { AlertDialogBasic } from "./examples/AlertDialogBasic.ts"
import alertDialogBasicCode from "./examples/AlertDialogBasic.ts?code"
import { AlertDialogDiscard } from "./examples/AlertDialogDiscard.ts"
import alertDialogDiscardCode from "./examples/AlertDialogDiscard.ts?code"
import { AlertDialogRows } from "./examples/AlertDialogRows.ts"
import alertDialogRowsCode from "./examples/AlertDialogRows.ts?code"
import { AlertDialogTypeToConfirm } from "./examples/AlertDialogTypeToConfirm.ts"
import alertDialogTypeToConfirmCode from "./examples/AlertDialogTypeToConfirm.ts?code"

export const entry: ComponentEntry = {
  slug: "alert-dialog",
  name: "AlertDialog",
  description: "A modal dialog that interrupts the user for a decision and can't be dismissed by a press outside.",
  kind: "component",
  source,
  examples: [
    {
      id: "basic",
      title: "Confirm a destructive action",
      description: "Focus starts on Cancel, and only a choice or Escape closes it.",
      code: alertDialogBasicCode,
      render: (h) => AlertDialogBasic(h, {})
    },
    {
      id: "async",
      title: "Async confirm",
      description: "The dialog stays open, and refuses Escape, until the request finishes.",
      code: alertDialogAsyncCode,
      render: (h) => AlertDialogAsync(h, {})
    },
    {
      id: "discard",
      title: "Discard changes",
      description: "A small confirmation in front of a draft the user would lose.",
      code: alertDialogDiscardCode,
      render: (h) => AlertDialogDiscard(h, {})
    },
    {
      id: "type-to-confirm",
      title: "Type to confirm",
      description: "The confirm button is disabled until the name matches, and Enter submits.",
      code: alertDialogTypeToConfirmCode,
      render: (h) => AlertDialogTypeToConfirm(h, {})
    },
    {
      id: "rows",
      title: "One dialog for a list",
      description: "Each row's trigger reports its id, so one alert dialog serves every row.",
      code: alertDialogRowsCode,
      render: (h) => AlertDialogRows(h, {})
    }
  ],
  parts: [
    { name: "trigger", description: "A <button> that opens it. Give it an id to tell several triggers apart." },
    { name: "portal", description: "The <div> in the top layer, around the parts below. undefined while closed, unless keepMounted." },
    { name: "backdrop", description: "A <div> that covers the page. undefined when nested, unless forceRenderBackdrop." },
    { name: "viewport", description: "A <div> that positions the popup. Optional." },
    { name: "popup", description: "A <div> with the alertdialog role and the content." },
    { name: "title", description: "A heading, <h1> to <h6>, that labels it." },
    { name: "description", description: "A <p> that describes it." },
    { name: "close", description: "A <button> that asks it to close." },
    { name: "initialFocus", description: "Any element, focused when it opens." },
    { name: "finalFocus", description: "Any element, focused when it closes instead of the trigger." }
  ],
  props: [
    { name: "open", type: "boolean", description: "Whether the alert dialog shows. Required: the consumer owns it." },
    { name: "triggerId", type: "string | null", description: "The id of the trigger it is open for, when it has several." },
    { name: "keepMounted", type: "boolean", description: "The portal stays in the page, hidden, while it is closed." },
    { name: "initialFocus", type: "boolean", description: "false leaves focus where it is when it opens." },
    { name: "finalFocus", type: "boolean", description: "false leaves focus where it is when it closes." },
    { name: "holdExit", type: "boolean", description: "Keeps it in its ending state while an exit animation of your own runs." }
  ],
  events: [
    { name: "RequestedOpen", description: "A trigger was pressed. Carries the trigger's id, or null." },
    { name: "RequestedClose", description: "Carries the reason: trigger-press, escape-key, close-press or close-watcher. Never outside-press." },
    { name: "Settled", description: "The transitions of an open or a close finished." }
  ],
  dataAttributes: [
    { name: "data-popup-open", description: "On the trigger while the popup is open for it." },
    { name: "data-open / data-closed", description: "On the backdrop, viewport and popup." },
    { name: "data-starting-style", description: "For the first frame after it opens, to transition from." },
    { name: "data-ending-style", description: "While it closes. It stays shown until the popup's transitions finish." },
    { name: "data-nested", description: "On the viewport and popup of one drawn inside another." },
    { name: "data-nested-dialog-open", description: "On the viewport and popup while a nested one is open. --nested-dialogs counts them." }
  ]
}
