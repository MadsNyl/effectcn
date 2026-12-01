import { Html } from "@effect/ui/html"
import { Avatar } from "@effect/ui-kit"
import { Schema } from "effect"
import { AvatarFallback, AvatarImage, AvatarRoot } from "#ui/avatar"

const sizes = ["xs", "sm", "md", "lg", "xl"] as const

export const AvatarSizes = Html.component({
  name: "AvatarSizes",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("flex flex-col items-center gap-4").children(
      h.div.class("flex items-center gap-3").children(
        sizes.map((size) =>
          Avatar(h, {
            key: `image-${size}`,
            props: { src: "/avatars/ada.svg" },
            view: (avatar) =>
              AvatarRoot(h, avatar, { size }).children(
                AvatarImage(h, avatar, { alt: "Ada Moreau" }),
                AvatarFallback(h, avatar)?.children("AM")
              )
          })
        )
      ),
      h.div.class("flex items-center gap-3").children(
        sizes.map((size) =>
          Avatar(h, {
            key: `initials-${size}`,
            view: (avatar) => AvatarRoot(h, avatar, { size }).children(AvatarFallback(h, avatar)?.children("AM"))
          })
        )
      )
    )
})
