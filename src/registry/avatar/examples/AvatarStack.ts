import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Avatar } from "@effect/ui-kit"
import { Schema } from "effect"
import { AvatarCount, AvatarFallback, AvatarGroup, AvatarImage, AvatarRoot } from "#ui/avatar"
import { Button } from "#ui/button"

const AvatarStackMessage = UiSchema.TaggedEnum({ PressedInvite: {}, PressedReset: {} })

const members = [
  { name: "Ada Moreau", initials: "AM", src: "/avatars/ada.svg" },
  { name: "Linus Vik", initials: "LV", src: "/avatars/linus.svg" },
  { name: "Grace Okafor", initials: "GO", src: "/avatars/grace.svg" },
  { name: "Mira Santos", initials: "MS", src: "/avatars/mira.svg" },
  { name: "Noor Haddad", initials: "NH", src: "/avatars/noor.svg" },
  { name: "Theo Lang", initials: "TL", src: "/avatars/theo.svg" },
  { name: "Ines Dahl", initials: "ID", src: undefined }
]

const shown = 4

export const AvatarStack = Html.component({
  name: "AvatarStack",
  model: Schema.Struct({ count: Schema.Number }),
  message: AvatarStackMessage
}).make({
  init: () => ({ count: 6 }),
  update: {
    PressedInvite: ($) => $.evolve({ count: (count) => Math.min(members.length, count + 1) }),
    PressedReset: ($) => $.evolve({ count: 3 })
  },
  view: (h, model) => {
    const team = members.slice(0, model.count)
    const overflow = team.length - shown
    return h.div.class("flex flex-col items-center gap-4").children(
      AvatarGroup(h).attrs({ role: "group", "aria-label": `${team.length} members` }).children(
        team.slice(0, shown).map((member) =>
          Avatar(h, {
            key: member.name,
            props: { src: member.src },
            view: (avatar) =>
              AvatarRoot(h, avatar).children(
                AvatarImage(h, avatar, { alt: member.name }),
                AvatarFallback(h, avatar)?.attr("title", member.name).children(member.initials)
              )
          })
        ),
        overflow > 0 ? AvatarCount(h, { count: overflow }) : undefined
      ),
      h.div.class("flex items-center gap-2").children(
        Button(h, { variant: "outline", size: "sm", onPress: AvatarStackMessage.PressedInvite() })
          .children("Invite a member"),
        Button(h, { variant: "ghost", size: "sm", onPress: AvatarStackMessage.PressedReset() }).children("Reset")
      ),
      h.p.class("m-0 text-xs text-muted-foreground tabular-nums").children(
        `${team.length} of ${members.length} members`
      )
    )
  }
})
