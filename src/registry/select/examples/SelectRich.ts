import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Select } from "@effect/ui-kit"
import { Schema } from "effect"
import { SelectIcon, SelectItem, SelectItemIndicator, SelectItemText, SelectPopup, SelectPositioner, SelectTrigger, SelectValue } from "#ui/select"

const roles = [
  {
    value: "viewer",
    label: "Viewer",
    description: "Can read and comment.",
    icon: "M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12zm10 3a3 3 0 100-6 3 3 0 000 6z"
  },
  {
    value: "editor",
    label: "Editor",
    description: "Can edit, but not share or delete.",
    icon: "M12 20h9M16.5 3.5a2.1 2.1 0 013 3L7 19l-4 1 1-4 12.5-12.5z"
  },
  {
    value: "admin",
    label: "Admin",
    description: "Can manage members and billing.",
    icon: "M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"
  },
  {
    value: "owner",
    label: "Owner",
    description: "Full access. Transfer it from the workspace settings.",
    icon: "M3 18h18M4 8l4 4 4-7 4 7 4-4-1.5 10h-13L4 8z",
    disabled: true
  }
]

const SelectRichMessage = UiSchema.TaggedEnum({
  RequestedOpenRole: {},
  RequestedCloseRole: {},
  PickedRole: { role: Schema.String }
})

const icon = <M>(h: Html.H<M>, path: string) =>
  h.el("svg")
    .attrs({
      viewBox: "0 0 24 24",
      fill: "none",
      stroke: "currentColor",
      "stroke-width": "2",
      "stroke-linecap": "round",
      "stroke-linejoin": "round",
      "aria-hidden": "true"
    })
    .children(h.el("path").attr("d", path))

export const SelectRich = Html.component({
  name: "SelectRich",
  model: Schema.Struct({ open: Schema.Boolean, role: Schema.String }),
  message: SelectRichMessage
}).make({
  init: () => ({ open: false, role: "editor" }),
  update: {
    RequestedOpenRole: ($) => $.evolve({ open: true }),
    RequestedCloseRole: ($) => $.evolve({ open: false }),
    PickedRole: ($, { role }) => $.evolve({ role })
  },
  view: (h, model) =>
    Select(h, {
      props: {
        open: model.open,
        value: model.role,
        items: roles.map(({ disabled, label, value }) => ({ value, label, disabled })),
        alignItemWithTrigger: false,
        align: "start",
        sideOffset: 6
      },
      onEmit: {
        RequestedOpen: () => SelectRichMessage.RequestedOpenRole(),
        RequestedClose: () => SelectRichMessage.RequestedCloseRole(),
        Picked: ({ value }) => typeof value === "string" ? SelectRichMessage.PickedRole({ role: value }) : undefined,
        Settled: () => undefined
      },
      view: (select) =>
        h.div.children(
          SelectTrigger(h, select).attr("aria-label", "Role").children(
            SelectValue(h, select),
            SelectIcon(h, select)
          ),
          SelectPositioner(h, select).children(
            SelectPopup(h, select, { class: "w-75" }).children(
              roles.map(({ description, icon: path, label, value }) =>
                SelectItem(h, select, { value, class: "items-start gap-2.5 p-2 [&_svg]:mt-0.5" }).children(
                  icon(h, path),
                  SelectItemText(h, select).children(
                    label,
                    h.span.class("block text-xs font-normal whitespace-normal text-muted-foreground").children(description)
                  ),
                  SelectItemIndicator(h, select, { value, class: "mt-[3px]" })
                )
              )
            )
          )
        )
    })
})
