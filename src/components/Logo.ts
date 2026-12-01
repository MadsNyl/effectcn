import type { Html } from "@effect/ui/html"

/**
 * The effectcn mark: Effect's stacked layers, with the middle layer drawn in
 * the theme's brand colour. It follows the text colour and the theme.
 */
export const Logo = <M>(h: Html.H<M>) =>
  h.el("svg").attrs({
    class: "logo",
    viewBox: "0 0 32 32",
    fill: "none",
    "stroke-linecap": "round",
    "stroke-linejoin": "round",
    "aria-hidden": "true"
  }).children(
    h.el("path").attrs({
      d: "M16 4.5 28 11 16 17.5 4 11Z",
      fill: "currentColor",
      stroke: "currentColor",
      "stroke-width": "1.8"
    }),
    h.el("path").attrs({ d: "M4.5 16.2 16 22.4l11.5-6.2", stroke: "var(--brand-soft)", "stroke-width": "2.6" }),
    h.el("path").attrs({ d: "M4.5 21.3 16 27.5l11.5-6.2", stroke: "currentColor", "stroke-width": "2.6" })
  )
