import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { ContextMenu } from "@effect/ui-kit"
import { Schema } from "effect"
import { ContextMenuGroup, ContextMenuItem, ContextMenuLabel, ContextMenuPopup, ContextMenuPositioner, ContextMenuSeparator, ContextMenuTrigger } from "#ui/context-menu"

const ContextMenuRowsMessage = UiSchema.TaggedEnum({
  RequestedOpenContextMenu: { triggerId: Schema.NullOr(Schema.String) },
  RequestedCloseContextMenu: {},
  PickedContextMenuItem: { value: Schema.String }
})

const File = Schema.Struct({ id: Schema.String, name: Schema.String, starred: Schema.Boolean })

const actions = [
  { value: "star", label: "Star" },
  { value: "duplicate", label: "Duplicate" },
  { value: "delete", label: "Delete" }
]

export const ContextMenuRows = Html.component({
  name: "ContextMenuRows",
  model: Schema.Struct({
    open: Schema.Boolean,
    target: Schema.NullOr(Schema.String),
    copies: Schema.Number,
    files: Schema.Array(File)
  }),
  message: ContextMenuRowsMessage
}).make({
  init: () => ({
    open: false,
    target: null,
    copies: 0,
    files: [
      { id: "file-readme", name: "README.md", starred: true },
      { id: "file-package", name: "package.json", starred: false },
      { id: "file-config", name: "tsconfig.json", starred: false }
    ]
  }),
  update: {
    // One menu serves every row: `triggerId` is the `id` of the row that opened it.
    RequestedOpenContextMenu: ($, { triggerId }) => $.evolve({ open: true, target: triggerId }),
    RequestedCloseContextMenu: ($) => $.evolve({ open: false }),
    PickedContextMenuItem: ($, { value }) => {
      const file = $.model.files.find((file) => file.id === $.model.target)
      if (file === undefined) return $.model
      switch (value) {
        case "star":
          return $.evolve({
            files: (files) => files.map((each) => each.id === file.id ? { ...each, starred: !each.starred } : each)
          })
        case "duplicate":
          return $.evolve({
            copies: (copies) => copies + 1,
            files: (files) =>
              files.flatMap((each) =>
                each.id === file.id
                  ? [each, { id: `file-copy-${$.model.copies}`, name: `Copy of ${each.name}`, starred: false }]
                  : [each]
              )
          })
        default:
          return $.evolve({ files: (files) => files.filter((each) => each.id !== file.id) })
      }
    }
  },
  view: (h, model) => {
    const target = model.files.find((file) => file.id === model.target)
    return ContextMenu(h, {
      props: { open: model.open, items: actions },
      onEmit: {
        RequestedOpen: ({ triggerId }) => ContextMenuRowsMessage.RequestedOpenContextMenu({ triggerId }),
        RequestedClose: () => ContextMenuRowsMessage.RequestedCloseContextMenu(),
        Picked: ({ value }) => ContextMenuRowsMessage.PickedContextMenuItem({ value }),
        Highlighted: () => undefined,
        Settled: () => undefined
      },
      view: (contextMenu) =>
        h.div.class("flex w-80 max-w-full flex-col gap-3").children(
          h.div.class("flex flex-col rounded-md border p-1").children(
            model.files.length === 0
              ? h.p.class("text-xs text-muted-foreground tabular-nums").children("No files left")
              : model.files.map((file) =>
                ContextMenuTrigger(h, contextMenu, {
                  id: file.id,
                  class: "flex h-8 items-center justify-between rounded-sm px-2 text-[13px] hover:bg-accent data-[popup-open]:bg-accent"
                }).children(
                  h.span.children(file.name),
                  file.starred ? h.span.class("text-brand").attr("aria-label", "Starred").children("★") : undefined
                )
              )
          ),
          h.p.class("text-xs text-muted-foreground tabular-nums").children("Right click a file"),
          ContextMenuPositioner(h, contextMenu).children(
            ContextMenuPopup(h, contextMenu).children(
              ContextMenuGroup(h, contextMenu, { group: "file" }).children(
                ContextMenuLabel(h, contextMenu, { group: "file" })
                  .children(target?.name ?? "File"),
                ContextMenuItem(h, contextMenu, { value: "star" })
                  .children(target?.starred === true ? "Remove star" : "Star"),
                ContextMenuItem(h, contextMenu, { value: "duplicate" }).children("Duplicate")
              ),
              ContextMenuSeparator(h, contextMenu),
              ContextMenuItem(h, contextMenu, { value: "delete", variant: "destructive" }).children("Delete")
            )
          )
        )
    })
  }
})
