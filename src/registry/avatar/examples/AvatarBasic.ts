import { Html } from "@effect/ui/html"
import { Avatar } from "@effect/ui-kit"
import { Schema } from "effect"
import { AvatarFallback, AvatarImage, AvatarRoot } from "#ui/avatar"

export const AvatarBasic = Html.component({
  name: "AvatarBasic",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("flex items-center gap-3").children(
      Avatar(h, {
        key: "loaded",
        props: { src: "/avatars/ada.svg" },
        view: (avatar) =>
          AvatarRoot(h, avatar).children(
            AvatarImage(h, avatar, { alt: "Ada Moreau" }),
            AvatarFallback(h, avatar)?.children("AM")
          )
      }),
      // The picture can't load, so the fallback stays.
      Avatar(h, {
        key: "broken",
        props: { src: "/avatars/missing.svg" },
        view: (avatar) =>
          AvatarRoot(h, avatar).children(
            AvatarImage(h, avatar, { alt: "Mira Santos" }),
            AvatarFallback(h, avatar)?.children("MS")
          )
      }),
      Avatar(h, {
        key: "none",
        view: (avatar) => AvatarRoot(h, avatar).children(AvatarFallback(h, avatar)?.children("NH"))
      })
    )
})
