import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/fieldset.ts?code"
import { FieldsetBasic } from "./examples/FieldsetBasic.ts"
import fieldsetBasicCode from "./examples/FieldsetBasic.ts?code"
import { FieldsetCard } from "./examples/FieldsetCard.ts"
import fieldsetCardCode from "./examples/FieldsetCard.ts?code"
import { FieldsetControls } from "./examples/FieldsetControls.ts"
import fieldsetControlsCode from "./examples/FieldsetControls.ts?code"
import { FieldsetDisabled } from "./examples/FieldsetDisabled.ts"
import fieldsetDisabledCode from "./examples/FieldsetDisabled.ts?code"
import { FieldsetNested } from "./examples/FieldsetNested.ts"
import fieldsetNestedCode from "./examples/FieldsetNested.ts?code"

export const entry: ComponentEntry = {
  slug: "fieldset",
  name: "Fieldset",
  description: "Groups several fields under one legend, and disables all of them at once.",
  kind: "component",
  source,
  examples: [
    {
      id: "basic",
      title: "Basic",
      description: "Two fields named by one legend.",
      code: fieldsetBasicCode,
      render: (h) => FieldsetBasic(h, {})
    },
    {
      id: "disabled",
      title: "Disabled",
      description: "One prop disables every field inside. Each Field reads the fieldset, so nothing is passed to it.",
      code: fieldsetDisabledCode,
      render: (h) => FieldsetDisabled(h, {})
    },
    {
      id: "card",
      title: "Card with a description",
      description: "The card variant, a description under the legend and the fields in a grid.",
      code: fieldsetCardCode,
      render: (h) => FieldsetCard(h, {})
    },
    {
      id: "nested",
      title: "Nested",
      description: "A fieldset inside another is disabled while the outer one is.",
      code: fieldsetNestedCode,
      render: (h) => FieldsetNested(h, {})
    },
    {
      id: "controls",
      title: "Controls without a field",
      description: "A slider and a number field take disabled from fieldset.disabled.",
      code: fieldsetControlsCode,
      render: (h) => FieldsetControls(h, {})
    }
  ],
  parts: [
    { name: "root", description: "The <fieldset>. Its aria-labelledby points at the legend." },
    { name: "legend", description: "Any element, usually a <div>. Always draw it." },
    { name: "disabled", description: "A boolean, for a control inside that is drawn without a Field." }
  ],
  props: [
    { name: "disabled", type: "boolean", description: "Sets the native disabled on the <fieldset>, which disables every control inside, and disables each Field inside." }
  ],
  dataAttributes: [
    { name: "data-disabled", description: "On the root and the legend, while the fieldset or one around it is disabled." }
  ]
}
