import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Tooltip } from "@effect/ui-kit"
import { Schema } from "effect"
import { buttonVariants } from "#ui/button"
import { TooltipPopup, TooltipPositioner } from "#ui/tooltip"

const Timing = Schema.Literals(["instant", "default", "slow", "lingering"])

const TooltipDelayMessage = UiSchema.TaggedEnum({
  RequestedOpenTooltip: { timing: Timing },
  RequestedCloseTooltip: { timing: Timing }
})

const timings = [
  { timing: "instant", label: "Instant", props: { delay: 0 }, text: "delay: 0" },
  { timing: "default", label: "Default", props: {}, text: "delay: 600, the default" },
  { timing: "slow", label: "Slow", props: { delay: 1200 }, text: "delay: 1200" },
  { timing: "lingering", label: "Lingering", props: { delay: 0, closeDelay: 800 }, text: "closeDelay: 800" }
] as const

export const TooltipDelay = Html.component({
  name: "TooltipDelay",
  model: Schema.Struct({ open: Schema.Array(Timing) }),
  message: TooltipDelayMessage
}).make({
  init: () => ({ open: [] }),
  update: {
    RequestedOpenTooltip: ($, { timing }) =>
      $.evolve({ open: (open) => open.includes(timing) ? open : [...open, timing] }),
    RequestedCloseTooltip: ($, { timing }) => $.evolve({ open: (open) => open.filter((other) => other !== timing) })
  },
  view: (h, model) =>
    h.div.class("flex flex-wrap items-center justify-center gap-2.5").children(
      ...timings.map(({ label, props, text, timing }) =>
        Tooltip(h, {
          key: timing,
          props: { open: model.open.includes(timing), sideOffset: 8, ...props },
          onEmit: {
            RequestedOpen: () => TooltipDelayMessage.RequestedOpenTooltip({ timing }),
            RequestedClose: () => TooltipDelayMessage.RequestedCloseTooltip({ timing })
          },
          view: (tooltip) =>
            h.div(
              tooltip.trigger(h.button.class(buttonVariants({ variant: "outline" }))).children(label),
              TooltipPositioner(h, tooltip).children(
                TooltipPopup(h, tooltip).children(text)
              )
            )
        })
      )
    )
})
