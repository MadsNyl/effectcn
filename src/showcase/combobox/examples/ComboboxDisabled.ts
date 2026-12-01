import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Combobox } from "@effect/ui-kit"
import { Schema } from "effect"
import {
  ComboboxEmpty,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxLabel,
  ComboboxList,
  ComboboxPopup,
  ComboboxPositioner,
  ComboboxTrigger
} from "#ui/combobox"

const plans = [
  { value: "hobby", label: "Hobby" },
  { value: "pro", label: "Pro" },
  { value: "team", label: "Team" },
  { value: "enterprise", label: "Enterprise (contact sales)", disabled: true }
]

const fields = [
  { key: "options", label: "Disabled option", disabled: false, readOnly: false },
  { key: "disabled", label: "Disabled", disabled: true, readOnly: false },
  { key: "read-only", label: "Read-only", disabled: false, readOnly: true }
]

const ComboboxDisabledMessage = UiSchema.TaggedEnum({
  RequestedOpenPlan: { key: Schema.String },
  RequestedClosePlan: { key: Schema.String },
  PickedPlan: { plan: Schema.NullOr(Schema.String) },
  RequestedInputValuePlan: { key: Schema.String, text: Schema.String }
})

export const ComboboxDisabled = Html.component({
  name: "ComboboxDisabled",
  model: Schema.Struct({
    open: Schema.NullOr(Schema.String),
    plan: Schema.NullOr(Schema.String),
    texts: Schema.Record(Schema.String, Schema.String)
  }),
  message: ComboboxDisabledMessage
}).make({
  init: () => ({ open: null, plan: "pro", texts: { options: "Pro", disabled: "Pro", "read-only": "Pro" } }),
  update: {
    RequestedOpenPlan: ($, { key }) => $.evolve({ open: key }),
    RequestedClosePlan: ($, { key }) => $.model.open === key ? $.evolve({ open: null }) : $.model,
    PickedPlan: ($, { plan }) => {
      const text = plans.find((item) => item.value === plan)?.label ?? ""
      return $.evolve({ plan, texts: Object.fromEntries(fields.map(({ key }) => [key, text])) })
    },
    RequestedInputValuePlan: ($, { key, text }) => $.evolve({ texts: (texts) => ({ ...texts, [key]: text }) })
  },
  view: (h, model) =>
    h.div.class("flex flex-wrap items-center gap-2.5").children(
      fields.map(({ disabled, key, label, readOnly }) =>
        Combobox(h, {
          key,
          props: {
            open: model.open === key,
            value: model.plan,
            inputValue: model.texts[key] ?? "",
            items: plans,
            disabled,
            readOnly,
            sideOffset: 6
          },
          onEmit: {
            RequestedOpen: () => ComboboxDisabledMessage.RequestedOpenPlan({ key }),
            RequestedClose: () => ComboboxDisabledMessage.RequestedClosePlan({ key }),
            Picked: ({ value }) => ComboboxDisabledMessage.PickedPlan({ plan: typeof value === "string" ? value : null }),
            RequestedInputValue: ({ inputValue }) =>
              ComboboxDisabledMessage.RequestedInputValuePlan({ key, text: inputValue }),
            Highlighted: () => undefined,
            Settled: () => undefined
          },
          view: (combobox) =>
            h.div.class("flex flex-col").children(
              ComboboxLabel(h, combobox).children(label),
              ComboboxInputGroup(h, combobox, { class: "w-44" }).children(
                ComboboxInput(h, combobox).attr("placeholder", "Select a plan"),
                ComboboxTrigger(h, combobox)
              ),
              ComboboxPositioner(h, combobox).children(
                ComboboxPopup(h, combobox).children(
                  ComboboxEmpty(h, combobox).children("No plan found."),
                  ComboboxList(h, combobox).children(
                    combobox.items.map(({ label, value }) =>
                      ComboboxItem(h, combobox, { value }).children(
                        label,
                        ComboboxItemIndicator(h, combobox, { value })
                      )
                    )
                  )
                )
              )
            )
        })
      )
    )
})
