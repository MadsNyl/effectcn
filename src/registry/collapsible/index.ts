import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/collapsible.ts?code"
import { CollapsibleBasic } from "./examples/CollapsibleBasic.ts"
import collapsibleBasicCode from "./examples/CollapsibleBasic.ts?code"
import { CollapsibleDisabled } from "./examples/CollapsibleDisabled.ts"
import collapsibleDisabledCode from "./examples/CollapsibleDisabled.ts?code"
import { CollapsibleHiddenUntilFound } from "./examples/CollapsibleHiddenUntilFound.ts"
import collapsibleHiddenUntilFoundCode from "./examples/CollapsibleHiddenUntilFound.ts?code"
import { CollapsibleKeepMounted } from "./examples/CollapsibleKeepMounted.ts"
import collapsibleKeepMountedCode from "./examples/CollapsibleKeepMounted.ts?code"
import { CollapsibleShowMore } from "./examples/CollapsibleShowMore.ts"
import collapsibleShowMoreCode from "./examples/CollapsibleShowMore.ts?code"
import { CollapsibleSidebar } from "./examples/CollapsibleSidebar.ts"
import collapsibleSidebarCode from "./examples/CollapsibleSidebar.ts?code"

export const entry: ComponentEntry = {
  slug: "collapsible",
  name: "Collapsible",
  description: "A panel that a button shows and hides.",
  kind: "component",
  source,
  examples: [
    {
      id: "basic",
      title: "Basic",
      description: "An icon trigger in a header. The panel's height animates from the kit's CSS variable.",
      code: collapsibleBasicCode,
      render: (h) => CollapsibleBasic(h, {})
    },
    {
      id: "show-more",
      title: "Show more",
      description: "The trigger sits after the panel and reads its label from collapsible.open.",
      code: collapsibleShowMoreCode,
      render: (h) => CollapsibleShowMore(h, {})
    },
    {
      id: "sidebar",
      title: "Sidebar sections",
      description: "Several collapsibles in one view, each with a key, their open ids in one Model field.",
      code: collapsibleSidebarCode,
      render: (h) => CollapsibleSidebar(h, {})
    },
    {
      id: "hidden-until-found",
      title: "Hidden until found",
      description: "The browser's find-in-page searches the closed panel and asks to open it on a match.",
      code: collapsibleHiddenUntilFoundCode,
      render: (h) => CollapsibleHiddenUntilFound(h, {})
    },
    {
      id: "keep-mounted",
      title: "Keep mounted",
      description: "With keepMounted the closed panel stays in the page, so what was typed in it survives.",
      code: collapsibleKeepMountedCode,
      render: (h) => CollapsibleKeepMounted(h, {})
    },
    {
      id: "disabled",
      title: "Disabled",
      description: "A disabled trigger is a disabled button, and the panel keeps the state it had.",
      code: collapsibleDisabledCode,
      render: (h) => CollapsibleDisabled(h, {})
    }
  ],
  parts: [
    { name: "root", description: "Any element around the trigger and the panel. Optional." },
    { name: "trigger", description: "The <button> that opens and closes the panel." },
    { name: "panel", description: "Any element with the content. Returns undefined once it has closed, unless kept mounted." },
    { name: "open, disabled, mounted, transitionStatus", description: "Plain values for markup that depends on the state." }
  ],
  props: [
    { name: "open", type: "boolean", description: "Whether the panel shows. Required: the consumer owns it." },
    { name: "disabled", type: "boolean", description: "Disables the trigger, and a find-in-page match emits nothing." },
    { name: "keepMounted", type: "boolean | \"css\"", description: "true keeps the closed panel in the page with hidden. \"css\" keeps it with data-closed and no hidden, so CSS decides." },
    { name: "hiddenUntilFound", type: "boolean", description: "The closed panel stays as hidden=\"until-found\", so find-in-page can reveal it." },
    { name: "holdExit", type: "boolean", description: "Keeps a closed panel in its ending state while true, for an exit animation the consumer runs." }
  ],
  events: [
    { name: "Toggled", description: "Asks for the value in open, with the reason: \"trigger-press\" or \"find-in-page\"." },
    { name: "Settled", description: "The transitions and animations of an open or a close finished." }
  ],
  dataAttributes: [
    { name: "data-open / data-closed", description: "On the root and the panel." },
    { name: "data-panel-open", description: "On the trigger while the panel is open." },
    { name: "data-disabled", description: "On every part while disabled." },
    { name: "data-starting-style", description: "For the first frame after the panel opens." },
    { name: "data-ending-style", description: "While the panel closes." },
    { name: "--collapsible-panel-height / --collapsible-panel-width", description: "CSS variables on the panel: its content's size in px while it opens and closes, auto otherwise." }
  ]
}
