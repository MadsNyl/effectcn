import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/button.ts?code"
import { ButtonDisabled } from "./examples/ButtonDisabled.ts"
import buttonDisabledCode from "./examples/ButtonDisabled.ts?code"
import { ButtonIconOnly } from "./examples/ButtonIconOnly.ts"
import buttonIconOnlyCode from "./examples/ButtonIconOnly.ts?code"
import { ButtonLoading } from "./examples/ButtonLoading.ts"
import buttonLoadingCode from "./examples/ButtonLoading.ts?code"
import { ButtonSizes } from "./examples/ButtonSizes.ts"
import buttonSizesCode from "./examples/ButtonSizes.ts?code"
import { ButtonSubmit } from "./examples/ButtonSubmit.ts"
import buttonSubmitCode from "./examples/ButtonSubmit.ts?code"
import { ButtonVariants } from "./examples/ButtonVariants.ts"
import buttonVariantsCode from "./examples/ButtonVariants.ts?code"
import { ButtonWithIcon } from "./examples/ButtonWithIcon.ts"
import buttonWithIconCode from "./examples/ButtonWithIcon.ts?code"

export const entry: ComponentEntry = {
  slug: "button",
  name: "Button",
  description: "A native button that can stay focusable while disabled.",
  kind: "view-function",
  source,
  examples: [
    {
      id: "variants",
      title: "Variants",
      description: "Seven looks, picked with the variant option.",
      code: buttonVariantsCode,
      render: (h) => ButtonVariants(h, {})
    },
    {
      id: "sizes",
      title: "Sizes",
      description: "Small, default and large, picked with the size option.",
      code: buttonSizesCode,
      render: (h) => ButtonSizes(h, {})
    },
    {
      id: "with-icon",
      title: "With icon",
      description: "An inline SVG before or after the label.",
      code: buttonWithIconCode,
      render: (h) => ButtonWithIcon(h, {})
    },
    {
      id: "icon-only",
      title: "Icon only",
      description: "A square button, in two sizes, that takes its name from aria-label.",
      code: buttonIconOnlyCode,
      render: (h) => ButtonIconOnly(h, {})
    },
    {
      id: "disabled",
      title: "Disabled",
      description:
        "A disabled button leaves the tab order. With focusableWhenDisabled it keeps its place and uses aria-disabled instead.",
      code: buttonDisabledCode,
      render: (h) => ButtonDisabled(h, {})
    },
    {
      id: "loading",
      title: "Loading",
      description: "A save that runs a Command. The loading option shows a spinner and keeps focus on the button.",
      code: buttonLoadingCode,
      render: (h) => ButtonLoading(h, {})
    },
    {
      id: "submit",
      title: "Submit",
      description: "A button only submits its form when its type says so.",
      code: buttonSubmitCode,
      render: (h) => ButtonSubmit(h, {})
    }
  ],
  props: [
    {
      name: "variant",
      type: "\"default\" | \"secondary\" | \"outline\" | \"ghost\" | \"brand\" | \"destructive\" | \"link\"",
      description: "The look. An option of the styled wrapper, beside props."
    },
    {
      name: "size",
      type: "\"default\" | \"sm\" | \"lg\" | \"icon\" | \"icon-sm\"",
      description: "The height and padding. An option of the styled wrapper."
    },
    {
      name: "loading",
      type: "boolean",
      description: "An option of the styled wrapper: shows a spinner, sets data-loading, and disables the button while keeping it focusable."
    },
    { name: "props.disabled", type: "boolean", description: "Sends no press message and sets data-disabled." },
    {
      name: "props.focusableWhenDisabled",
      type: "boolean",
      description: "A disabled button stays in the tab order, with aria-disabled in place of the native disabled."
    },
    {
      name: "props.type",
      type: "\"button\" | \"submit\" | \"reset\"",
      description: "The native button type. \"button\" by default."
    },
    {
      name: "element",
      type: "h.button",
      description: "The caller's button, to share it with another part such as a tooltip trigger."
    }
  ],
  events: [
    { name: "onPress", description: "The message a click, Space or Enter sends. A disabled button sends none." }
  ],
  dataAttributes: [
    { name: "data-disabled", description: "Present while the button is disabled, with or without the native attribute." },
    { name: "data-loading", description: "Set by the styled wrapper while loading." }
  ]
}
