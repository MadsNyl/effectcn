import { Html } from "@effect/ui/html"
import { Avatar } from "@effect/ui-kit"
import { Schema } from "effect"
import { AvatarFallback, AvatarImage, AvatarRoot } from "#ui/avatar"

const people = [
  { name: "Ada Moreau", email: "ada@example.com", initials: "AM", src: "/avatars/ada.svg" },
  { name: "Mira Santos", email: "mira@example.com", initials: "MS", src: "/avatars/mira.svg" },
  { name: "Theo Lang", email: "theo@example.com", initials: "TL", src: undefined }
]

export const AvatarList = Html.component({
  name: "AvatarList",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.ul.class("m-0 flex w-full max-w-xs list-none flex-col gap-4 p-0").children(
      people.map((person) =>
        h.li.class("flex items-center gap-3").children(
          Avatar(h, {
            key: person.email,
            props: { src: person.src },
            view: (avatar) =>
              // The name is beside the picture, so the picture itself is decorative.
              AvatarRoot(h, avatar).attr("aria-hidden", "true").children(
                AvatarImage(h, avatar, { alt: "" }),
                AvatarFallback(h, avatar)?.children(person.initials)
              )
          }),
          h.div.class("min-w-0").children(
            h.p.class("m-0 truncate text-sm font-medium").children(person.name),
            h.p.class("m-0 truncate text-[13px] text-muted-foreground").children(person.email)
          )
        )
      )
    )
})
