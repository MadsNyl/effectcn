import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Tooltip, TooltipProvider } from "@effect/ui-kit"
import { Schema } from "effect"
import { buttonVariants } from "#ui/button"
import { TooltipPopup, TooltipPositioner, TooltipShortcut } from "#ui/tooltip"

const Tool = Schema.Literals(["bold", "italic", "underline", "link"])

const TooltipProviderToolbarMessage = UiSchema.TaggedEnum({
  RequestedOpenTooltip: { tool: Tool },
  RequestedCloseTooltip: { tool: Tool },
  ClickedTool: { tool: Tool }
})

const tools = [
  { tool: "bold", label: "Bold", shortcut: "⌘B", glyph: "B" },
  { tool: "italic", label: "Italic", shortcut: "⌘I", glyph: "I" },
  { tool: "underline", label: "Underline", shortcut: "⌘U", glyph: "U" },
  { tool: "link", label: "Insert link", shortcut: "⌘K", glyph: "↗" }
] as const

export const TooltipProviderToolbar = Html.component({
  name: "TooltipProviderToolbar",
  model: Schema.Struct({ tip: Schema.NullOr(Tool), active: Schema.Array(Tool) }),
  message: TooltipProviderToolbarMessage
}).make({
  init: () => ({ tip: null, active: ["bold"] }),
  update: {
    RequestedOpenTooltip: ($, { tool }) => $.evolve({ tip: tool }),
    RequestedCloseTooltip: ($, { tool }) => $.model.tip === tool ? $.evolve({ tip: null }) : $.model,
    ClickedTool: ($, { tool }) =>
      $.evolve({
        active: (active) => active.includes(tool) ? active.filter((other) => other !== tool) : [...active, tool]
      })
  },
  view: (h, model) =>
    // Once one tooltip of the group has shown, its neighbours open without their delay,
    // until 600 ms after the last one closed.
    TooltipProvider(h, {
      props: { timeout: 600 },
      view: () =>
        h.div.class("flex items-center gap-0.5 rounded-lg border bg-background p-1 shadow-sm").attrs({ role: "toolbar", "aria-label": "Formatting" }).children(
          ...tools.map(({ glyph, label, shortcut, tool }) =>
            Tooltip(h, {
              key: tool,
              props: { open: model.tip === tool, sideOffset: 8, delay: 700 },
              onEmit: {
                RequestedOpen: () => TooltipProviderToolbarMessage.RequestedOpenTooltip({ tool }),
                RequestedClose: () => TooltipProviderToolbarMessage.RequestedCloseTooltip({ tool })
              },
              view: (tooltip) =>
                h.div(
                  tooltip.trigger(
                    h.button.class(buttonVariants({ variant: model.active.includes(tool) ? "secondary" : "ghost", size: "icon" })).attrs({ "aria-label": label, "aria-pressed": model.active.includes(tool) ? "true" : "false" })
                  ).on("click", TooltipProviderToolbarMessage.ClickedTool({ tool })).children(glyph),
                  TooltipPositioner(h, tooltip).children(
                    TooltipPopup(h, tooltip).children(label, TooltipShortcut(h).children(shortcut))
                  )
                )
            })
          )
        )
    })
})
