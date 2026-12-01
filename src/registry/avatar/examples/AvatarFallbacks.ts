import { Html } from "@effect/ui/html"
import { Avatar } from "@effect/ui-kit"
import { Schema } from "effect"
import { AvatarFallback, AvatarImage, AvatarRoot } from "#ui/avatar"

export const AvatarFallbacks = Html.component({
  name: "AvatarFallbacks",
  model: Schema.Struct({}),
  message: Schema.Never
}).make({
  init: () => ({}),
  update: ($) => $.model,
  view: (h) =>
    h.div.class("flex items-center gap-3").children(
      Avatar(h, {
        key: "initials",
        view: (avatar) => AvatarRoot(h, avatar).children(AvatarFallback(h, avatar)?.children("MN"))
      }),
      Avatar(h, {
        key: "brand",
        view: (avatar) =>
          AvatarRoot(h, avatar, { variant: "brand" }).children(AvatarFallback(h, avatar)?.children("KT"))
      }),
      Avatar(h, {
        key: "icon",
        view: (avatar) =>
          AvatarRoot(h, avatar).children(
            AvatarFallback(h, avatar)?.attrs({ role: "img", "aria-label": "Unknown user" }).children(
              h.el("svg").attrs({
                viewBox: "0 0 24 24",
                fill: "none",
                stroke: "currentColor",
                "stroke-width": "2",
                "stroke-linecap": "round",
                "aria-hidden": "true"
              }).children(
                h.el("circle").attrs({ cx: "12", cy: "8", r: "4" }),
                h.el("path").attr("d", "M4 21c0-4 3.6-7 8-7s8 3 8 7")
              )
            )
          )
      }),
      // The fallback waits 600ms, so a fast picture doesn't flash the initials.
      Avatar(h, {
        key: "delayed",
        props: { src: "/avatars/grace.svg", fallbackDelay: 600 },
        view: (avatar) =>
          AvatarRoot(h, avatar).children(
            AvatarImage(h, avatar, { alt: "Grace Okafor" }),
            AvatarFallback(h, avatar)?.children("GO")
          )
      })
    )
})
