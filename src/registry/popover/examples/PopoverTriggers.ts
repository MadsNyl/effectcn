import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Popover } from "@effect/ui-kit"
import { Schema } from "effect"
import { PopoverDescription, PopoverPopup, PopoverPositioner, PopoverTitle, PopoverViewport } from "#ui/popover"

const PopoverTriggersMessage = UiSchema.TaggedEnum({
  RequestedOpenPopover: { triggerId: Schema.NullOr(Schema.String) },
  RequestedClosePopover: {}
})

const members = [
  { id: "member-ada", initials: "AL", name: "Ada Lovelace", role: "Engineering · Owner", note: "Reviews pull requests on weekday mornings." },
  { id: "member-grace", initials: "GH", name: "Grace Hopper", role: "Compilers · Admin", note: "On call this week. Page her for anything that blocks a release." },
  { id: "member-alan", initials: "AT", name: "Alan Turing", role: "Research · Member", note: "Away until Monday." }
] as const

const avatarClass =
  "grid size-10 place-items-center rounded-full border bg-muted text-xs font-semibold transition-colors duration-150 " +
  "hover:bg-accent data-[popup-open]:border-brand data-[popup-open]:bg-brand-wash"

export const PopoverTriggers = Html.component({
  name: "PopoverTriggers",
  model: Schema.Struct({ open: Schema.Boolean, triggerId: Schema.NullOr(Schema.String) }),
  message: PopoverTriggersMessage
}).make({
  init: () => ({ open: false, triggerId: null }),
  update: {
    // Also emitted while open, when another trigger asks for the popover.
    RequestedOpenPopover: ($, { triggerId }) => $.evolve({ open: true, triggerId }),
    RequestedClosePopover: ($) => $.evolve({ open: false })
  },
  view: (h, model) =>
    Popover(h, {
      props: { open: model.open, triggerId: model.triggerId, sideOffset: 8 },
      onEmit: {
        RequestedOpen: ({ triggerId }) => PopoverTriggersMessage.RequestedOpenPopover({ triggerId }),
        RequestedClose: () => PopoverTriggersMessage.RequestedClosePopover(),
        Settled: () => undefined
      },
      view: (popover) => {
        const member = members.find(({ id }) => id === popover.triggerId) ?? members[0]
        return h.div.class("flex flex-wrap items-center justify-center gap-2.5").children(
          ...members.map(({ id, initials, name }) =>
            popover.trigger({
              element: h.button.class(avatarClass).attrs({ id, "aria-label": name }),
              openOnHover: true,
              delay: 100,
              closeDelay: 150
            }).children(initials)
          ),
          popover.portal(h.div)?.children(
            PopoverPositioner(h, popover).children(
              PopoverPopup(h, popover).children(
                // The viewport keeps the last trigger's content for a moment, so the two can cross-fade.
                PopoverViewport(h, popover).children(
                  PopoverTitle(h, popover).children(member.name),
                  PopoverDescription(h, popover).children(member.role),
                  h.p.class("m-0 border-t pt-2 text-[13px] leading-normal").children(member.note)
                )
              )
            )
          )
        )
      }
    })
})
