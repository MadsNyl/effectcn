import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/dialog.ts?code"
import { DialogBasic } from "./examples/DialogBasic.ts"
import dialogBasicCode from "./examples/DialogBasic.ts?code"
import { DialogForm } from "./examples/DialogForm.ts"
import dialogFormCode from "./examples/DialogForm.ts?code"
import { DialogModes } from "./examples/DialogModes.ts"
import dialogModesCode from "./examples/DialogModes.ts?code"
import { DialogNested } from "./examples/DialogNested.ts"
import dialogNestedCode from "./examples/DialogNested.ts?code"
import { DialogScrollable } from "./examples/DialogScrollable.ts"
import dialogScrollableCode from "./examples/DialogScrollable.ts?code"
import { DialogSizes } from "./examples/DialogSizes.ts"
import dialogSizesCode from "./examples/DialogSizes.ts?code"
import { DialogUnsavedChanges } from "./examples/DialogUnsavedChanges.ts"
import dialogUnsavedChangesCode from "./examples/DialogUnsavedChanges.ts?code"

export const entry: ComponentEntry = {
  slug: "dialog",
  name: "Dialog",
  description: "A popup in the top layer that asks for the user's attention, with focus, dismissal and nesting handled.",
  kind: "component",
  source,
  examples: [
    {
      id: "basic",
      title: "Basic",
      description: "A modal dialog with a title, a description and three ways to close it.",
      code: dialogBasicCode,
      render: (h) => DialogBasic(h, {})
    },
    {
      id: "form",
      title: "With a form",
      description: "The draft lives in the Model. Enter submits, and initialFocus picks the first field.",
      code: dialogFormCode,
      render: (h) => DialogForm(h, {})
    },
    {
      id: "scrollable",
      title: "Scrollable content",
      description: "The popup never grows past the viewport: its body scrolls between a fixed header and footer.",
      code: dialogScrollableCode,
      render: (h) => DialogScrollable(h, {})
    },
    {
      id: "nested",
      title: "Nested",
      description: "A dialog drawn inside another's popup. The outer one steps back using --nested-dialogs.",
      code: dialogNestedCode,
      render: (h) => DialogNested(h, {})
    },
    {
      id: "modes",
      title: "Modal, focus trap and non-modal",
      description: "The modal prop decides whether the page behind takes presses and whether Tab stays inside.",
      code: dialogModesCode,
      render: (h) => DialogModes(h, {})
    },
    {
      id: "sizes",
      title: "Sizes and several triggers",
      description: "One dialog opened from four triggers, in four sizes up to full screen.",
      code: dialogSizesCode,
      render: (h) => DialogSizes(h, {})
    },
    {
      id: "unsaved-changes",
      title: "Refusing a close",
      description: "The consumer owns open, so a close with unsaved changes asks before it discards them.",
      code: dialogUnsavedChangesCode,
      render: (h) => DialogUnsavedChanges(h, {})
    }
  ],
  parts: [
    { name: "trigger", description: "A <button> that opens it. Give it an id to tell several triggers apart." },
    { name: "portal", description: "The <div> in the top layer, around the parts below. undefined while closed, unless keepMounted." },
    { name: "backdrop", description: "A <div> that covers the page. undefined when nested, unless forceRenderBackdrop." },
    { name: "viewport", description: "A <div> that positions the popup. Optional." },
    { name: "popup", description: "A <div> with the dialog role, aria-modal when modal, and the content." },
    { name: "title", description: "A heading, <h1> to <h6>, that labels it." },
    { name: "description", description: "A <p> that describes it." },
    { name: "close", description: "A <button> that asks it to close." },
    { name: "initialFocus", description: "Any element, focused when it opens." },
    { name: "finalFocus", description: "Any element, focused when it closes instead of the trigger." }
  ],
  props: [
    { name: "open", type: "boolean", description: "Whether the dialog shows. Required: the consumer owns it." },
    { name: "modal", type: "boolean | \"trap-focus\"", description: "true by default. \"trap-focus\" keeps Tab inside but leaves the page usable, false does neither." },
    { name: "disablePointerDismissal", type: "boolean", description: "A press outside the popup doesn't ask to close." },
    { name: "triggerId", type: "string | null", description: "The id of the trigger the dialog is open for, when it has several." },
    { name: "keepMounted", type: "boolean", description: "The portal stays in the page, hidden, while the dialog is closed." },
    { name: "initialFocus", type: "boolean", description: "false leaves focus where it is when the dialog opens." },
    { name: "finalFocus", type: "boolean", description: "false leaves focus where it is when the dialog closes." },
    { name: "nested", type: "boolean", description: "false keeps a dialog drawn inside another one out of the nesting." },
    { name: "holdExit", type: "boolean", description: "Keeps a closed dialog in its ending state while an exit animation of your own runs." },
    { name: "topLayer", type: "boolean", description: "false draws the dialog in place, inside its positioned ancestor, and makes it non-modal." }
  ],
  events: [
    { name: "RequestedOpen", description: "A trigger was pressed. Carries the trigger's id, or null." },
    { name: "RequestedClose", description: "Carries the reason: trigger-press, outside-press, escape-key, close-press, focus-out or close-watcher." },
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
