import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { KeyboardBar } from "#ui/virtual-keyboard"

const VirtualKeyboardComposerMessage = UiSchema.TaggedEnum({
  PressedOpen: {},
  PressedClose: {},
  UpdatedDraft: { value: Schema.String },
  SubmittedDraft: {}
})

export const VirtualKeyboardComposer = Html.component({
  name: "VirtualKeyboardComposer",
  model: Schema.Struct({ open: Schema.Boolean, draft: Schema.String, sent: Schema.Array(Schema.String) }),
  message: VirtualKeyboardComposerMessage
}).make({
  init: () => ({ open: false, draft: "", sent: [] }),
  update: {
    PressedOpen: ($) => $.evolve({ open: true }),
    PressedClose: ($) => $.evolve({ open: false }),
    UpdatedDraft: ($, { value }) => $.evolve({ draft: value }),
    SubmittedDraft: ($) =>
      $.model.draft.trim() === ""
        ? $.model
        : $.evolve({ sent: (sent) => [...sent, $.model.draft.trim()], draft: "" })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-3").children(
      Button(h, { variant: "outline", onPress: VirtualKeyboardComposerMessage.PressedOpen() }).children(
        "Open the composer"
      ),
      h.p.class("text-xs text-muted-foreground").children(
        model.sent.length === 0
          ? "On a phone, the bar stays above the keyboard while you type."
          : `Sent: ${model.sent.join(", ")}`
      ),
      // The bar's mount writes --keyboard-inset while a keyboard is up, and
      // its `bottom` reads it.
      model.open &&
        KeyboardBar(h).children(
          h.form
            .class("mx-auto flex w-full max-w-xl items-center gap-2")
            .on("submit", VirtualKeyboardComposerMessage.SubmittedDraft())
            .children(
              h.input
                .class("h-8 min-w-0 flex-1 rounded-md border border-input bg-background px-3 text-[13px]")
                .attrs({ placeholder: "Write a message", "aria-label": "Message", enterkeyhint: "send" })
                .value(model.draft)
                .on("input", ({ value }) => VirtualKeyboardComposerMessage.UpdatedDraft({ value })),
              Button(h, { size: "sm", props: { type: "submit" } }).children("Send"),
              Button(h, { variant: "ghost", size: "sm", onPress: VirtualKeyboardComposerMessage.PressedClose() })
                .children("Close")
            )
        )
    )
})
