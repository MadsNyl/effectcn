import { Html } from "@effect/ui/html"
import { Avatar } from "@effect/ui-kit"
import { Schema } from "effect"
import { AvatarFallback, AvatarImage, AvatarRoot, AvatarStatus } from "#ui/avatar"

const people = [
  { name: "Ada Moreau", initials: "AM", src: "/avatars/ada.svg", status: "online" },
  { name: "Mira Santos", initials: "MS", src: "/avatars/mira.svg", status: "away" },
  { name: "Noor Haddad", initials: "NH", src: undefined, status: "offline" }
] as const

export const AvatarPresence = Html.component({
  name: "AvatarPresence",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("flex items-center gap-6").children(
      people.map((person) =>
        Avatar(h, {
          key: person.name,
          props: { src: person.src },
          view: (avatar) =>
            AvatarRoot(h, avatar, { size: "lg" }).children(
              AvatarImage(h, avatar, { alt: person.name }),
              AvatarFallback(h, avatar)?.children(person.initials),
              AvatarStatus(h, { status: person.status })
            )
        })
      )
    )
})
