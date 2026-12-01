import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/date-field.ts?code"
import { DateFieldBasic } from "./examples/DateFieldBasic.ts"
import dateFieldBasicCode from "./examples/DateFieldBasic.ts?code"
import { DateFieldDisabled } from "./examples/DateFieldDisabled.ts"
import dateFieldDisabledCode from "./examples/DateFieldDisabled.ts?code"
import { DateFieldIso } from "./examples/DateFieldIso.ts"
import dateFieldIsoCode from "./examples/DateFieldIso.ts?code"
import { DateFieldLabelled } from "./examples/DateFieldLabelled.ts"
import dateFieldLabelledCode from "./examples/DateFieldLabelled.ts?code"
import { DateFieldLocales } from "./examples/DateFieldLocales.ts"
import dateFieldLocalesCode from "./examples/DateFieldLocales.ts?code"
import { DateFieldSizes } from "./examples/DateFieldSizes.ts"
import dateFieldSizesCode from "./examples/DateFieldSizes.ts?code"

export const entry: ComponentEntry = {
  slug: "date-field",
  name: "DateField",
  description: "A text input that formats and parses a calendar date for a locale and commits it on blur or Enter.",
  kind: "component",
  source,
  examples: [
    {
      id: "basic",
      title: "Basic",
      description: "Type a date and press Enter or leave the field. Text that doesn't parse reverts.",
      code: dateFieldBasicCode,
      render: (h) => DateFieldBasic(h, {})
    },
    {
      id: "iso",
      title: "ISO format",
      description: "A locale that writes yyyy-mm-dd, and a hidden input that submits the ISO date under name.",
      code: dateFieldIsoCode,
      render: (h) => DateFieldIso(h, {})
    },
    {
      id: "locales",
      title: "Locale formats",
      description: "One date, four locales. Each field parses its own order, and ISO everywhere.",
      code: dateFieldLocalesCode,
      render: (h) => DateFieldLocales(h, {})
    },
    {
      id: "labelled",
      title: "Label, description and error",
      description: "Inside a Field, which names the input and shows the consumer's validation.",
      code: dateFieldLabelledCode,
      render: (h) => DateFieldLabelled(h, {})
    },
    {
      id: "sizes",
      title: "Sizes",
      code: dateFieldSizesCode,
      render: (h) => DateFieldSizes(h, {})
    },
    {
      id: "disabled",
      title: "Disabled and read-only",
      description: "Disabled submits nothing; read-only stays focusable and selectable but commits nothing.",
      code: dateFieldDisabledCode,
      render: (h) => DateFieldDisabled(h, {})
    }
  ],
  parts: [
    {
      name: "input",
      description: "The <input>. The kit wraps it in a display: contents span that also holds the hidden form input."
    },
    { name: "pattern", description: "Value: the locale's pattern, such as dd/mm/yyyy, for a placeholder or hint." },
    { name: "value, inputValue", description: "Values: the normalized date and the text the input shows." },
    { name: "disabled, readOnly, required", description: "Values: the props, as booleans." }
  ],
  props: [
    { name: "value", type: "DateTime | null", description: "The date, or null for an empty field." },
    { name: "locale", type: "string | string[]", description: "Formats, parses and derives pattern." },
    { name: "name", type: "string", description: "Adds a hidden input that submits the date as YYYY-MM-DD." },
    { name: "form", type: "string", description: "The id of the form that submits it, when outside one." },
    { name: "disabled", type: "boolean", description: "Disables both inputs and commits nothing." },
    { name: "readOnly", type: "boolean", description: "Focusable and selectable, but commits nothing." },
    { name: "required", type: "boolean", description: "Sets the native required attribute." }
  ],
  events: [
    {
      name: "Committed",
      description: "{ date }: blur or Enter with a parsed date that differs from value. Empty text commits null."
    }
  ],
  dataAttributes: [
    { name: "data-disabled", description: "On input: the field is disabled." },
    { name: "data-readonly", description: "On input: the field is read-only." },
    { name: "data-required", description: "On input: the field is required." },
    { name: "data-invalid", description: "On input, from an enclosing Field whose invalid is true." }
  ]
}
