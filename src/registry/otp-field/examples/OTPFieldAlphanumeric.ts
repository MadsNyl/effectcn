import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { OTPField } from "@effect/ui-kit"
import { Redacted, Schema } from "effect"
import { OTPFieldInput, OTPFieldRoot } from "#ui/otp-field"

const OTPFieldAlphanumericMessage = UiSchema.TaggedEnum({
  UpdatedOTPField: { value: Schema.Redacted(Schema.String) },
  RejectedOTPField: {}
})

export const OTPFieldAlphanumeric = Html.component({
  name: "OTPFieldAlphanumeric",
  model: Schema.Struct({ code: Schema.Redacted(Schema.String), rejected: Schema.Boolean }),
  message: OTPFieldAlphanumericMessage
}).make({
  init: () => ({ code: Redacted.make("EF"), rejected: false }),
  update: {
    // What is stored is what the slots show, so this is where the code is changed on the way in.
    UpdatedOTPField: (_, { value }) => ({
      code: Redacted.make(Redacted.value(value).toUpperCase()),
      rejected: false
    }),
    RejectedOTPField: ($) => $.evolve({ rejected: true })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-3.5").children(
      h.label.class("text-[13px] font-medium").attr("for", "otp-invite").children("Invite code"),
      OTPField(h, {
        props: { value: model.code, length: 5, id: "otp-invite", validationType: "alphanumeric", name: "invite" },
        onEmit: {
          Updated: ({ value }) => OTPFieldAlphanumericMessage.UpdatedOTPField({ value }),
          Completed: () => undefined,
          Rejected: () => OTPFieldAlphanumericMessage.RejectedOTPField()
        },
        view: (otpField) =>
          OTPFieldRoot(h, otpField).children(
            Array.from({ length: otpField.length }, (_, index) =>
              OTPFieldInput(h, otpField, { index }))
          )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").attr("role", "status").children(
        model.rejected
          ? "Only letters and digits fit here."
          : "Letters are stored in upper case. Try typing a dash."
      )
    )
})
