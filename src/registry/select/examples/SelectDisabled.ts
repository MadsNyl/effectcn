import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Select } from "@effect/ui-kit"
import { Schema } from "effect"
import { SelectIcon, SelectItem, SelectItemIndicator, SelectItemText, SelectLabel, SelectPopup, SelectPositioner, SelectTrigger, SelectValue } from "#ui/select"

const regions = [
  { value: "fra1", label: "Frankfurt (fra1)" },
  { value: "lhr1", label: "London (lhr1)" },
  { value: "iad1", label: "Washington, D.C. (iad1)", disabled: true },
  { value: "sfo1", label: "San Francisco (sfo1)" },
  { value: "hnd1", label: "Tokyo (hnd1)", disabled: true },
  { value: "syd1", label: "Sydney (syd1)" }
]

const selects = [
  { key: "options", label: "Disabled options", disabled: false, readOnly: false },
  { key: "disabled", label: "Disabled", disabled: true, readOnly: false },
  { key: "read-only", label: "Read-only", disabled: false, readOnly: true }
]

const SelectDisabledMessage = UiSchema.TaggedEnum({
  RequestedOpenRegion: { key: Schema.String },
  RequestedCloseRegion: { key: Schema.String },
  PickedRegion: { region: Schema.String }
})

export const SelectDisabled = Html.component({
  name: "SelectDisabled",
  model: Schema.Struct({ open: Schema.NullOr(Schema.String), region: Schema.String }),
  message: SelectDisabledMessage
}).make({
  init: () => ({ open: null, region: "fra1" }),
  update: {
    RequestedOpenRegion: ($, { key }) => $.evolve({ open: key }),
    RequestedCloseRegion: ($, { key }) => $.model.open === key ? $.evolve({ open: null }) : $.model,
    PickedRegion: ($, { region }) => $.evolve({ region })
  },
  view: (h, model) =>
    h.div.class("flex flex-wrap items-start gap-2.5").children(
      selects.map(({ disabled, key, label, readOnly }) =>
        Select(h, {
          key,
          props: { open: model.open === key, value: model.region, items: regions, disabled, readOnly },
          onEmit: {
            RequestedOpen: () => SelectDisabledMessage.RequestedOpenRegion({ key }),
            RequestedClose: () => SelectDisabledMessage.RequestedCloseRegion({ key }),
            Picked: ({ value }) =>
              typeof value === "string" ? SelectDisabledMessage.PickedRegion({ region: value }) : undefined,
            Settled: () => undefined
          },
          view: (select) =>
            h.div.class("flex flex-col").children(
              SelectLabel(h, select).children(label),
              SelectTrigger(h, select, { class: "w-full" }).children(
                SelectValue(h, select),
                SelectIcon(h, select)
              ),
              SelectPositioner(h, select).children(
                SelectPopup(h, select).children(
                  regions.map(({ label, value }) =>
                    SelectItem(h, select, { value }).children(
                      SelectItemText(h, select).children(label),
                      SelectItemIndicator(h, select, { value })
                    )
                  )
                )
              )
            )
        })
      )
    )
})
