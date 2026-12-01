import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Checkbox, CheckboxGroup } from "@effect/ui-kit"
import { Schema } from "effect"
import { CheckboxIndicator, CheckboxRoot } from "#ui/checkbox"
import { CheckboxGroupRoot } from "#ui/checkbox-group"

const CheckboxGroupCardsMessage = UiSchema.TaggedEnum({
  UpdatedIntegrations: { value: Schema.Array(Schema.String) }
})

const integrations = [
  { value: "github", label: "GitHub", description: "Link pull requests to issues." },
  { value: "slack", label: "Slack", description: "Post updates to a channel." },
  { value: "linear", label: "Linear", description: "Sync status both ways." },
  { value: "sentry", label: "Sentry", description: "Attach errors to releases." }
]

export const CheckboxGroupCards = Html.component({
  name: "CheckboxGroupCards",
  model: Schema.Struct({ integrations: Schema.Array(Schema.String) }),
  message: CheckboxGroupCardsMessage
}).make({
  init: () => ({ integrations: ["github", "slack"] }),
  update: {
    UpdatedIntegrations: ($, { value }) => $.evolve({ integrations: value })
  },
  view: (h, model) =>
    CheckboxGroup(h, {
      props: { value: model.integrations },
      onEmit: { Updated: ({ value }) => CheckboxGroupCardsMessage.UpdatedIntegrations({ value }) },
      view: (checkboxGroup) =>
        CheckboxGroupRoot(h, checkboxGroup, { class: "w-full max-w-md grid-cols-2" })
          .attr("aria-label", "Integrations")
          .children(
            integrations.map(({ description, label, value }) =>
              h.label
                .class(
                  "flex cursor-pointer items-start gap-2.5 rounded-md border bg-card px-3.5 py-3 text-[13px] transition-colors duration-150 select-none hover:bg-accent has-[[data-checked]]:border-brand has-[[data-checked]]:bg-brand-wash"
                ).children(
                Checkbox(h, {
                  key: value,
                  props: { value },
                  view: (checkbox) =>
                    CheckboxRoot(h, checkbox).children(CheckboxIndicator(h, checkbox))
                }),
                h.span.class("grid gap-0.5").children(
                  h.span.class("leading-4 font-medium").children(label),
                  h.span.class("text-muted-foreground").children(description)
                )
              )
            )
          )
    })
})
