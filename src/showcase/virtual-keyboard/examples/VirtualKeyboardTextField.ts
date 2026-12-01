import { Mount, UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { VirtualKeyboard } from "@effect/ui-kit"
import { Schema, Stream } from "effect"
import { Button } from "#ui/button"

const Focused = Schema.Struct({ name: Schema.String, opensKeyboard: Schema.Boolean })

const VirtualKeyboardTextFieldMessage = UiSchema.TaggedEnum({
  FocusedControl: { focused: Focused }
})

// Handlers get plain data, never the element, so "is this a text field?"
// is asked in a mount, which has the node.
const TrackFocusedControl = Mount.makeStream(
  "TrackFocusedControl",
  { args: {} },
  (node: HTMLElement) =>
    Stream.fromEventListener<FocusEvent>(node, "focusin").pipe(
      Stream.map(({ target }) => ({
        name: target instanceof HTMLElement ? target.getAttribute("aria-label") ?? target.tagName.toLowerCase() : "",
        opensKeyboard: VirtualKeyboard.textFieldOf(target) !== null
      }))
    )
)

const field = "h-8 min-w-0 rounded-md border border-input bg-background px-3 text-[13px]"

export const VirtualKeyboardTextField = Html.component({
  name: "VirtualKeyboardTextField",
  model: Schema.Struct({ focused: Schema.NullOr(Focused) }),
  message: VirtualKeyboardTextFieldMessage
}).make({
  init: () => ({ focused: null }),
  update: {
    FocusedControl: ($, { focused }) => $.evolve({ focused })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-md flex-col gap-4").children(
      h.div
        .class("grid grid-cols-2 items-center gap-2.5")
        .onMount(
          TrackFocusedControl().pipe(
            Mount.map((focused) => VirtualKeyboardTextFieldMessage.FocusedControl({ focused }))
          )
        )
        .children(
          h.input.class(field).attrs({ "aria-label": "Text input", placeholder: "Text" }),
          h.input.class(field).attrs({ type: "email", "aria-label": "Email input", placeholder: "Email" }),
          h.textarea.class(`${field} resize-none py-1.5`).attrs({
            "aria-label": "Textarea",
            placeholder: "Textarea",
            rows: "1"
          }),
          h.div
            .class(`${field} flex items-center`)
            .attrs({ contenteditable: "true", role: "textbox", "aria-label": "Editable element" })
            .children("Editable"),
          h.input.class(field).attrs({ type: "date", "aria-label": "Date input" }),
          h.input.class("accent-brand").attrs({ type: "range", "aria-label": "Range input" }),
          h.label.class("flex items-center gap-2 text-[13px]").children(
            h.input.class("accent-brand").attrs({ type: "checkbox", "aria-label": "Checkbox" }),
            "Checkbox"
          ),
          Button(h, { variant: "outline", size: "sm" }).attr("aria-label", "Button").children("Button")
        ),
      h.p.class("rounded-md bg-muted px-3 py-2 text-[13px]").attr("aria-live", "polite").children(
        model.focused === null
          ? "Focus a control."
          : `${model.focused.name}: ${model.focused.opensKeyboard ? "opens the keyboard" : "no keyboard"}`
      )
    )
})
