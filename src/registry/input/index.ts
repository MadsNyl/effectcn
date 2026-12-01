import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/input.ts?code"
import { InputAddons } from "./examples/InputAddons.ts"
import inputAddonsCode from "./examples/InputAddons.ts?code"
import { InputBasic } from "./examples/InputBasic.ts"
import inputBasicCode from "./examples/InputBasic.ts?code"
import { InputFile } from "./examples/InputFile.ts"
import inputFileCode from "./examples/InputFile.ts?code"
import { InputPassword } from "./examples/InputPassword.ts"
import inputPasswordCode from "./examples/InputPassword.ts?code"
import { InputSizes } from "./examples/InputSizes.ts"
import inputSizesCode from "./examples/InputSizes.ts?code"
import { InputStates } from "./examples/InputStates.ts"
import inputStatesCode from "./examples/InputStates.ts?code"
import { InputWithLabel } from "./examples/InputWithLabel.ts"
import inputWithLabelCode from "./examples/InputWithLabel.ts?code"

export const entry: ComponentEntry = {
  slug: "input",
  name: "Input",
  description: "A native text input whose value lives in your Model.",
  kind: "view-function",
  source,
  examples: [
    {
      id: "basic",
      title: "Basic",
      description: "Typing sends onUpdate, and the input shows the value you pass back.",
      code: inputBasicCode,
      render: (h) => InputBasic(h, {})
    },
    {
      id: "with-label",
      title: "With label",
      description: "A label pointing at the input's id, and a hint it is described by.",
      code: inputWithLabelCode,
      render: (h) => InputWithLabel(h, {})
    },
    {
      id: "sizes",
      title: "Sizes",
      description: "Three heights from a data-size attribute.",
      code: inputSizesCode,
      render: (h) => InputSizes(h, {})
    },
    {
      id: "addons",
      title: "Icons and addons",
      description: "A group draws the border, so an icon, a shortcut or a unit sits inside it.",
      code: inputAddonsCode,
      render: (h) => InputAddons(h, {})
    },
    {
      id: "states",
      title: "Disabled, read-only and invalid",
      description: "The disabled prop, the native readonly attribute and aria-invalid.",
      code: inputStatesCode,
      render: (h) => InputStates(h, {})
    },
    {
      id: "password",
      title: "Password",
      description: "A redacted value with a button that reveals it.",
      code: inputPasswordCode,
      render: (h) => InputPassword(h, {})
    },
    {
      id: "file",
      title: "File",
      description: "A file input styled with the same class.",
      code: inputFileCode,
      render: (h) => InputFile(h, {})
    }
  ],
  props: [
    { name: "props.value", type: "string", description: "What the input shows. Store what onUpdate reports and pass it back." },
    { name: "props.disabled", type: "boolean", description: "Sets the native disabled attribute and data-disabled, and sends nothing." },
    { name: "element", type: "h.input", description: "An input builder to share with another part, such as field.control(h.input)." }
  ],
  events: [
    { name: "onUpdate", description: "Called on every edit with { value }, the text the user left in the field." }
  ],
  dataAttributes: [
    { name: "data-disabled", description: "Present while disabled is set." }
  ]
}
