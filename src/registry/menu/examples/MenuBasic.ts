import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Menu } from "@effect/ui-kit"
import { Schema } from "effect"
import { MenuChevron, MenuGroup, MenuItem, MenuLabel, MenuPopup, MenuPositioner, MenuSeparator, MenuShortcut, MenuTrigger } from "#ui/menu"

const MenuBasicMessage = UiSchema.TaggedEnum({
  RequestedOpenMenu: {},
  RequestedCloseMenu: {},
  PickedMenuItem: { value: Schema.String }
})

const account = [
  { value: "profile", label: "Profile", shortcut: "⇧⌘P" },
  { value: "billing", label: "Billing", shortcut: "⌘B" },
  { value: "settings", label: "Settings", shortcut: "⌘," }
]

const team = [
  { value: "invite", label: "Invite people" },
  { value: "new-team", label: "New team", shortcut: "⌘T" }
]

const items = [...account, ...team, { value: "sign-out", label: "Sign out", shortcut: "⇧⌘Q" }]

export const MenuBasic = Html.component({
  name: "MenuBasic",
  model: Schema.Struct({ open: Schema.Boolean, picked: Schema.NullOr(Schema.String) }),
  message: MenuBasicMessage
}).make({
  init: () => ({ open: false, picked: null }),
  update: {
    RequestedOpenMenu: ($) => $.evolve({ open: true }),
    RequestedCloseMenu: ($) => $.evolve({ open: false }),
    PickedMenuItem: ($, { value }) => $.evolve({ picked: value })
  },
  view: (h, model) =>
    h.div.class("flex flex-col items-center gap-4").children(
      Menu(h, {
        props: { open: model.open, items, align: "start", sideOffset: 6 },
        onEmit: {
          RequestedOpen: () => MenuBasicMessage.RequestedOpenMenu(),
          RequestedClose: () => MenuBasicMessage.RequestedCloseMenu(),
          Picked: ({ value }) => MenuBasicMessage.PickedMenuItem({ value }),
          Highlighted: () => undefined,
          RequestedQuery: () => undefined,
          Settled: () => undefined
        },
        view: (menu) => {
          const item = ({ label, shortcut, value }: { value: string; label: string; shortcut?: string }) =>
            MenuItem(h, menu, { value }).children(label, shortcut === undefined ? undefined : MenuShortcut(h).children(shortcut))
          return h.div.children(
            MenuTrigger(h, menu).children("My account", MenuChevron(h)),
            MenuPositioner(h, menu).children(
              MenuPopup(h, menu).children(
                MenuGroup(h, menu, { group: "account" }).children(
                  MenuLabel(h, menu, { group: "account" }).children("My account"),
                  account.map(item)
                ),
                MenuSeparator(h, menu),
                team.map(item),
                MenuSeparator(h, menu),
                item(items[items.length - 1]!)
              )
            )
          )
        }
      }),
      h.p.class("text-xs text-muted-foreground tabular-nums").children(model.picked === null ? "Nothing picked yet" : `Picked ${model.picked}`)
    )
})
