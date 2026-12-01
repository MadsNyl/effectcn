import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/form.ts?code"
import { FormChecklist } from "./examples/FormChecklist.ts"
import formChecklistCode from "./examples/FormChecklist.ts?code"
import { FormOnBlur } from "./examples/FormOnBlur.ts"
import formOnBlurCode from "./examples/FormOnBlur.ts?code"
import { FormServerError } from "./examples/FormServerError.ts"
import formServerErrorCode from "./examples/FormServerError.ts?code"
import { FormSignUp } from "./examples/FormSignUp.ts"
import formSignUpCode from "./examples/FormSignUp.ts?code"
import { FormSubmittedValues } from "./examples/FormSubmittedValues.ts"
import formSubmittedValuesCode from "./examples/FormSubmittedValues.ts?code"

export const entry: ComponentEntry = {
  slug: "form",
  name: "Form",
  description: "A form that moves focus to its first invalid control after a submit.",
  kind: "component",
  source,
  examples: [
    {
      id: "sign-up",
      title: "Sign up",
      description: "Validated with Validation. Submit it empty: every field shows its error and the first one takes focus.",
      code: formSignUpCode,
      render: (h) => FormSignUp(h, {})
    },
    {
      id: "server-error",
      title: "Server error",
      description: "A Command stands in for the server. Its rejection lands on the field with reject, and the field is focused.",
      code: formServerErrorCode,
      render: (h) => FormServerError(h, {})
    },
    {
      id: "on-blur",
      title: "Validate on blur",
      description: "With mode: \"onBlur\" a field shows its result once it was left.",
      code: formOnBlurCode,
      render: (h) => FormOnBlur(h, {})
    },
    {
      id: "checklist",
      title: "Password checklist",
      description: "The rules of a field listed as requirements, and a rule that compares two fields.",
      code: formChecklistCode,
      render: (h) => FormChecklist(h, {})
    },
    {
      id: "submitted-values",
      title: "Submitted values",
      description: "Submitted carries every named control, so native inputs can keep their own values.",
      code: formSubmittedValuesCode,
      render: (h) => FormSubmittedValues(h, {})
    }
  ],
  parts: [
    { name: "root", description: "The <form>. Writes novalidate, and handles submit on a layer of its own." }
  ],
  events: [
    {
      name: "Submitted",
      description: "{ fields, entries }: every submit, with the named controls. fields holds the first value of each name, entries every name and value in document order."
    }
  ]
}
