import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { OTPField } from "@effect/ui-kit"
import { Redacted, Schema } from "effect"
import { OTPFieldGroup, OTPFieldInput, OTPFieldRoot, OTPFieldSeparator } from "#ui/otp-field"

const OTPFieldWithSeparatorMessage = UiSchema.TaggedEnum({
  UpdatedOTPField: { value: Schema.Redacted(Schema.String) }
})

export const OTPFieldWithSeparator = Html.component({
  name: "OTPFieldWithSeparator",
  model: Schema.Struct({ code: Schema.Redacted(Schema.String) }),
  message: OTPFieldWithSeparatorMessage
}).make({
  init: () => ({ code: Redacted.make("123") }),
  update: {
    UpdatedOTPField: (_, { value }) => ({ code: value })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-3.5").children(
      h.label.class("text-[13px] font-medium").attr("for", "otp-separator").children("Verification code"),
      // A <label for> pointing at the id prop focuses the first slot and names the group.
      OTPField(h, {
        props: { value: model.code, length: 6, id: "otp-separator", name: "code" },
        onEmit: {
          Updated: ({ value }) => OTPFieldWithSeparatorMessage.UpdatedOTPField({ value }),
          Completed: () => undefined,
          Rejected: () => undefined
        },
        view: (otpField) => {
          const slots = (indexes: ReadonlyArray<number>) =>
            OTPFieldGroup(h).children(
              indexes.map((index) => OTPFieldInput(h, otpField, { index }))
            )
          return OTPFieldRoot(h, otpField).children(
            slots([0, 1, 2]),
            OTPFieldSeparator(h),
            slots([3, 4, 5])
          )
        }
      })
    )
})
