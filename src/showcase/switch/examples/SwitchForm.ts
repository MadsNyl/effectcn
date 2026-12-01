import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { Switch, SwitchLabel } from "#ui/switch"

const SwitchFormMessage = UiSchema.TaggedEnum({
  ToggledAnalytics: { checked: Schema.Boolean },
  ToggledCrashReports: { checked: Schema.Boolean },
  SubmittedForm: { fields: Schema.Record(Schema.String, Schema.String) }
})

export const SwitchForm = Html.component({
  name: "SwitchForm",
  model: Schema.Struct({
    analytics: Schema.Boolean,
    crashReports: Schema.Boolean,
    saved: Schema.NullOr(Schema.String)
  }),
  message: SwitchFormMessage
}).make({
  init: () => ({ analytics: false, crashReports: true, saved: null }),
  update: {
    ToggledAnalytics: ($, { checked }) => $.evolve({ analytics: checked }),
    ToggledCrashReports: ($, { checked }) => $.evolve({ crashReports: checked }),
    SubmittedForm: ($, { fields }) => $.evolve({ saved: JSON.stringify(fields) })
  },
  view: (h, model) =>
    h.form
      .class("flex flex-col items-start gap-3.5")
      .on("submit", ({ fields }) => SwitchFormMessage.SubmittedForm({ fields }))
      .children(
        // The root carries a hidden input. An off switch submits its uncheckedValue, or nothing.
        SwitchLabel(h).children(
          Switch(h, {
            props: { checked: model.analytics, name: "analytics", value: "on", uncheckedValue: "off" },
            onToggle: ({ checked }) => SwitchFormMessage.ToggledAnalytics({ checked })
          }),
          "Usage analytics"
        ),
        SwitchLabel(h).children(
          Switch(h, {
            props: { checked: model.crashReports, name: "crashReports" },
            onToggle: ({ checked }) => SwitchFormMessage.ToggledCrashReports({ checked })
          }),
          "Crash reports"
        ),
        Button(h, { size: "sm", props: { type: "submit" } }).children("Save preferences"),
        h.p.class("text-xs text-muted-foreground").children(
          model.saved === null ? "Nothing submitted yet" : `Submitted ${model.saved}`
        )
      )
})
