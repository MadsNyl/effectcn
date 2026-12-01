import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Schema } from "effect"
import { Input, InputAddon, InputGroup, InputIcon } from "#ui/input"

const InputAddonsMessage = UiSchema.TaggedEnum({
  UpdatedQuery: { value: Schema.String },
  UpdatedSite: { value: Schema.String },
  UpdatedAmount: { value: Schema.String }
})

export const InputAddons = Html.component({
  name: "InputAddons",
  model: Schema.Struct({ query: Schema.String, site: Schema.String, amount: Schema.String }),
  message: InputAddonsMessage
}).make({
  init: () => ({ query: "", site: "effect", amount: "49" }),
  update: {
    UpdatedQuery: ($, { value }) => $.evolve({ query: value }),
    UpdatedSite: ($, { value }) => $.evolve({ site: value }),
    UpdatedAmount: ($, { value }) => $.evolve({ amount: value })
  },
  view: (h, model) =>
    h.div.class("flex w-full max-w-90 flex-col gap-3.5").children(
      InputGroup(h).children(
        InputIcon(h).children(
          h.el("svg")
            .attrs({ viewBox: "0 0 24 24", fill: "none", stroke: "currentColor", "stroke-width": "2" })
            .children(
              h.el("circle").attrs({ cx: "11", cy: "11", r: "7" }),
              h.el("path").attrs({ d: "m20 20-3.5-3.5", "stroke-linecap": "round" })
            )
        ),
        Input(h, {
          props: { value: model.query },
          onUpdate: ({ value }) => InputAddonsMessage.UpdatedQuery({ value })
        })
          .attrs({ type: "search", placeholder: "Search components", "aria-label": "Search" }),
        h.kbd.class("mr-2 shrink-0 rounded-xs border bg-muted px-1.5 py-px font-mono text-[11px] text-muted-foreground").children("⌘K")
      ),
      InputGroup(h).children(
        InputAddon(h).children("https://"),
        Input(h, {
          props: { value: model.site },
          onUpdate: ({ value }) => InputAddonsMessage.UpdatedSite({ value })
        })
          .attr("aria-label", "Site name"),
        InputAddon(h).children(".website")
      ),
      InputGroup(h).children(
        InputAddon(h).children("$"),
        Input(h, {
          props: { value: model.amount },
          onUpdate: ({ value }) => InputAddonsMessage.UpdatedAmount({ value })
        })
          .attrs({ inputmode: "decimal", "aria-label": "Amount in US dollars" }),
        InputAddon(h).children("USD")
      )
    )
})
