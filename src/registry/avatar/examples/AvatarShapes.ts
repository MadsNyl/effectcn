import { Html } from "@effect/ui/html"
import { Avatar } from "@effect/ui-kit"
import { Schema } from "effect"
import { AvatarFallback, AvatarImage, AvatarRoot } from "#ui/avatar"

const shapes = ["circle", "rounded", "square"] as const

export const AvatarShapes = Html.component({
  name: "AvatarShapes",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("flex flex-wrap items-start justify-center gap-8").children(
      shapes.map((shape) =>
        h.div.class("flex flex-col items-center gap-3").children(
          h.div.class("flex items-center gap-2.5").children(
            Avatar(h, {
              key: `image-${shape}`,
              props: { src: "/avatars/linus.svg" },
              view: (avatar) =>
                AvatarRoot(h, avatar, { shape, size: "lg" }).children(
                  AvatarImage(h, avatar, { alt: "Linus Vik" }),
                  AvatarFallback(h, avatar)?.children("LV")
                )
            }),
            Avatar(h, {
              key: `initials-${shape}`,
              view: (avatar) =>
                AvatarRoot(h, avatar, { shape, size: "lg" }).children(AvatarFallback(h, avatar)?.children("LV"))
            })
          ),
          h.p.class("m-0 text-xs text-muted-foreground").children(shape)
        )
      )
    )
})
