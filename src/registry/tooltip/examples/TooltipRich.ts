import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Tooltip } from "@effect/ui-kit"
import { Schema } from "effect"
import { TooltipPopup, TooltipPositioner } from "#ui/tooltip"

const TooltipRichMessage = UiSchema.TaggedEnum({
  RequestedOpenTooltip: {},
  RequestedCloseTooltip: {}
})

const facts = [["Used", "820 000"], ["Limit", "1 000 000"], ["Resets", "1 December"]] as const

export const TooltipRich = Html.component({
  name: "TooltipRich",
  model: Schema.Struct({ open: Schema.Boolean }),
  message: TooltipRichMessage
}).make({
  init: () => ({ open: false }),
  update: {
    RequestedOpenTooltip: ($) => $.evolve({ open: true }),
    RequestedCloseTooltip: ($) => $.evolve({ open: false })
  },
  view: (h, model) =>
    h.p.class("m-0 flex items-center gap-1.5 text-sm").children(
      "Usage this month: 82% of quota ",
      Tooltip(h, {
        // The pointer can move onto the popup, so its text can be selected. closeDelay gives it time to get there.
        props: { open: model.open, side: "bottom", align: "start", sideOffset: 8, delay: 150, closeDelay: 150 },
        onEmit: {
          RequestedOpen: () => TooltipRichMessage.RequestedOpenTooltip(),
          RequestedClose: () => TooltipRichMessage.RequestedCloseTooltip()
        },
        view: (tooltip) =>
          h.span(
            tooltip.trigger(h.button
              .class(
                "grid size-4.5 place-items-center rounded-full border text-[11px] font-semibold text-muted-foreground " +
                  "transition-colors duration-150 hover:bg-accent hover:text-foreground"
              )
              .attr("aria-label", "How quota is counted")).children("?"),
            TooltipPositioner(h, tooltip).children(
              TooltipPopup(h, tooltip, { variant: "rich" }).children(
                h.strong.class("text-[13px]").children("How quota is counted"),
                h.span.class("text-muted-foreground").children("Every request that reaches your project counts once, cached responses included."),
                h.dl.class("m-0 mt-1 grid grid-cols-[auto_1fr] gap-x-4 gap-y-0.5 border-t pt-2 tabular-nums").children(
                  ...facts.flatMap(([term, value]) => [
                    h.dt.class("text-muted-foreground").children(term),
                    h.dd.class("m-0 text-right font-medium").children(value)
                  ])
                )
              )
            )
          )
      })
    )
})
