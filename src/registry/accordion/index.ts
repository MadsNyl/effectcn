import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/accordion.ts?code"
import { AccordionCard } from "./examples/AccordionCard.ts"
import accordionCardCode from "./examples/AccordionCard.ts?code"
import { AccordionControlled } from "./examples/AccordionControlled.ts"
import accordionControlledCode from "./examples/AccordionControlled.ts?code"
import { AccordionDisabled } from "./examples/AccordionDisabled.ts"
import accordionDisabledCode from "./examples/AccordionDisabled.ts?code"
import { AccordionFaq } from "./examples/AccordionFaq.ts"
import accordionFaqCode from "./examples/AccordionFaq.ts?code"
import { AccordionIcons } from "./examples/AccordionIcons.ts"
import accordionIconsCode from "./examples/AccordionIcons.ts?code"
import { AccordionMultiple } from "./examples/AccordionMultiple.ts"
import accordionMultipleCode from "./examples/AccordionMultiple.ts?code"

export const entry: ComponentEntry = {
  slug: "accordion",
  name: "Accordion",
  description: "A set of panels, each under a heading with a button that shows and hides it.",
  kind: "component",
  source,
  examples: [
    {
      id: "faq",
      title: "Single",
      description: "Opening a question closes the others. The panel's height animates from the kit's CSS variable.",
      code: accordionFaqCode,
      render: (h) => AccordionFaq(h, {})
    },
    {
      id: "multiple",
      title: "Multiple",
      description: "With multiple, each item opens and closes on its own.",
      code: accordionMultipleCode,
      render: (h) => AccordionMultiple(h, {})
    },
    {
      id: "disabled",
      title: "Disabled item",
      description: "A disabled item's trigger is a disabled button and emits nothing.",
      code: accordionDisabledCode,
      render: (h) => AccordionDisabled(h, {})
    },
    {
      id: "card",
      title: "Card",
      description: "The same parts inside a bordered card, from the root's variant option.",
      code: accordionCardCode,
      render: (h) => AccordionCard(h, {})
    },
    {
      id: "icons",
      title: "With icons",
      description: "Separate items with a leading icon, tinted through data-open while open.",
      code: accordionIconsCode,
      render: (h) => AccordionIcons(h, {})
    },
    {
      id: "controlled",
      title: "Expand and collapse all",
      description: "The open values live in the Model, so other controls can change them.",
      code: accordionControlledCode,
      render: (h) => AccordionControlled(h, {})
    }
  ],
  parts: [
    { name: "accordion.root", description: "The <div> around the items." },
    { name: "item.root", description: "The <div> around an item's header and panel." },
    { name: "item.header", description: "An <h1> to <h6> around the trigger." },
    { name: "item.trigger", description: "The <button> that opens and closes the item's panel." },
    { name: "item.panel", description: "The <div> with the content. Returns undefined once it has closed, unless kept mounted." }
  ],
  props: [
    { name: "value", type: "ReadonlyArray<string>", description: "The values of the open items. Required: the consumer owns it." },
    { name: "multiple", type: "boolean", description: "Lets several items be open at once. Off by default." },
    { name: "disabled", type: "boolean", description: "Disables every item." },
    { name: "keepMounted", type: "boolean", description: "Closed panels stay in the page, with hidden." },
    { name: "hiddenUntilFound", type: "boolean", description: "Closed panels stay in the page as hidden=\"until-found\", so find-in-page can open them." },
    { name: "orientation", type: "\"vertical\" | \"horizontal\"", description: "Written as data-orientation on every part, for styling." },
    { name: "AccordionItem: value", type: "string", description: "The item's value, unique within its accordion. Required." },
    { name: "AccordionItem: disabled", type: "boolean", description: "Disables this item." }
  ],
  events: [
    { name: "Toggled", description: "The value the user asked for and the reason. Store it and pass it back as value." },
    { name: "AccordionItem: Settled", description: "The panel's open or close transition finished." }
  ],
  dataAttributes: [
    { name: "data-open / data-closed", description: "On the item's root, header and panel." },
    { name: "data-panel-open", description: "On the trigger while its panel is open." },
    { name: "data-disabled", description: "On every part of a disabled accordion or item." },
    { name: "data-starting-style / data-ending-style", description: "On the item's root, trigger and panel: the first frame after opening, and while closing." },
    { name: "data-index", description: "The item's position among the accordion's items." },
    { name: "data-orientation", description: "The accordion's orientation, vertical by default." },
    { name: "--accordion-panel-height / --accordion-panel-width", description: "CSS variables on the panel: its content's size in px while it opens and closes, auto otherwise." }
  ]
}
