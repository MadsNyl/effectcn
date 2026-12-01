import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { ContextMenu } from "@effect/ui-kit"
import { Schema } from "effect"
import { ContextMenuCheckboxItem, ContextMenuGroup, ContextMenuLabel, ContextMenuPopup, ContextMenuPositioner, ContextMenuRadioGroup, ContextMenuRadioItem, ContextMenuSeparator, ContextMenuTrigger } from "#ui/context-menu"

const ContextMenuCheckableMessage = UiSchema.TaggedEnum({
  RequestedOpenContextMenu: {},
  RequestedCloseContextMenu: {},
  PickedContextMenuItem: { value: Schema.String, checked: Schema.Boolean }
})

const toggles = [
  { value: "grid", label: "Show grid" },
  { value: "rulers", label: "Show rulers" },
  { value: "snap", label: "Snap to guides" }
]

const zooms = [
  { value: "50", label: "50%" },
  { value: "100", label: "100%" },
  { value: "200", label: "200%" }
]

const area =
  "grid min-h-36 w-80 max-w-full place-items-center rounded-md border border-dashed border-input p-4 text-center " +
  "text-[13px] text-muted-foreground transition-colors data-[popup-open]:border-ring data-[popup-open]:bg-brand-wash"

export const ContextMenuCheckable = Html.component({
  name: "ContextMenuCheckable",
  model: Schema.Struct({ open: Schema.Boolean, shown: Schema.Array(Schema.String), zoom: Schema.String }),
  message: ContextMenuCheckableMessage
}).make({
  init: () => ({ open: false, shown: ["grid"], zoom: "100" }),
  update: {
    RequestedOpenContextMenu: ($) => $.evolve({ open: true }),
    RequestedCloseContextMenu: ($) => $.evolve({ open: false }),
    PickedContextMenuItem: ($, { checked, value }) =>
      zooms.some((zoom) => zoom.value === value)
        ? $.evolve({ zoom: value })
        : $.evolve({ shown: (shown) => checked ? [...shown, value] : shown.filter((toggle) => toggle !== value) })
  },
  view: (h, model) =>
    ContextMenu(h, {
      props: {
        open: model.open,
        items: [
          ...toggles.map((toggle) => ({ ...toggle, checked: model.shown.includes(toggle.value) })),
          ...zooms.map((zoom) => ({ ...zoom, checked: zoom.value === model.zoom }))
        ]
      },
      onEmit: {
        RequestedOpen: () => ContextMenuCheckableMessage.RequestedOpenContextMenu(),
        RequestedClose: () => ContextMenuCheckableMessage.RequestedCloseContextMenu(),
        Picked: ({ checked, value }) => ContextMenuCheckableMessage.PickedContextMenuItem({ value, checked: checked === true }),
        Highlighted: () => undefined,
        Settled: () => undefined
      },
      view: (contextMenu) =>
        h.div.class("flex flex-col items-center gap-4").children(
          ContextMenuTrigger(h, contextMenu, { class: area }).children(
            `Canvas at ${model.zoom}%` + (model.shown.length === 0 ? "" : `, with ${model.shown.join(", ")}`)
          ),
          ContextMenuPositioner(h, contextMenu).children(
            ContextMenuPopup(h, contextMenu).children(
              toggles.map(({ label, value }) =>
                ContextMenuCheckboxItem(h, contextMenu, { value }).children(label)
              ),
              ContextMenuSeparator(h, contextMenu),
              ContextMenuGroup(h, contextMenu, { group: "zoom" }).children(
                ContextMenuLabel(h, contextMenu, { group: "zoom" }).children("Zoom"),
                ContextMenuRadioGroup(h, contextMenu).children(
                  zooms.map(({ label, value }) =>
                    ContextMenuRadioItem(h, contextMenu, { value }).children(label)
                  )
                )
              )
            )
          )
        )
    })
})
