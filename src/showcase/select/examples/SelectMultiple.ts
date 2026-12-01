import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Select } from "@effect/ui-kit"
import { Schema } from "effect"
import { SelectIcon, SelectItem, SelectItemCheckbox, SelectItemText, SelectLabel, SelectPopup, SelectPositioner, SelectTrigger, SelectValue } from "#ui/select"

const channels = [
  { value: "email", label: "Email" },
  { value: "push", label: "Push" },
  { value: "sms", label: "SMS" },
  { value: "slack", label: "Slack" },
  { value: "webhook", label: "Webhook" }
]

const SelectMultipleMessage = UiSchema.TaggedEnum({
  RequestedOpenChannels: {},
  RequestedCloseChannels: {},
  PickedChannels: { channels: Schema.Array(Schema.String) }
})

export const SelectMultiple = Html.component({
  name: "SelectMultiple",
  model: Schema.Struct({ open: Schema.Boolean, channels: Schema.Array(Schema.String) }),
  message: SelectMultipleMessage
}).make({
  init: () => ({ open: false, channels: ["email", "slack"] }),
  update: {
    RequestedOpenChannels: ($) => $.evolve({ open: true }),
    RequestedCloseChannels: ($) => $.evolve({ open: false }),
    PickedChannels: ($, { channels }) => $.evolve({ channels })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-start gap-3.5").children(
      // With `multiple`, a pick toggles the item and leaves the popup open.
      Select(h, {
        props: {
          open: model.open,
          value: model.channels,
          items: channels,
          multiple: true,
          placeholder: "No channels",
          alignItemWithTrigger: false,
          align: "start",
          sideOffset: 6
        },
        onEmit: {
          RequestedOpen: () => SelectMultipleMessage.RequestedOpenChannels(),
          RequestedClose: () => SelectMultipleMessage.RequestedCloseChannels(),
          Picked: ({ value }) =>
            SelectMultipleMessage.PickedChannels({ channels: Array.isArray(value) ? value : [] }),
          Settled: () => undefined
        },
        view: (select) =>
          h.div.class("flex w-60 flex-col").children(
            SelectLabel(h, select).children("Notify me by"),
            SelectTrigger(h, select, { class: "w-full" }).children(
              SelectValue(h, select),
              SelectIcon(h, select)
            ),
            SelectPositioner(h, select).children(
              SelectPopup(h, select).children(
                channels.map(({ label, value }) =>
                  SelectItem(h, select, { value }).children(
                    SelectItemCheckbox(h),
                    SelectItemText(h, select).children(label)
                  )
                )
              )
            )
          )
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(`${model.channels.length} of ${channels.length} channels on`)
    )
})
