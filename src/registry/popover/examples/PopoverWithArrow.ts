import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Popover } from "@effect/ui-kit"
import { Schema } from "effect"
import { buttonVariants } from "#ui/button"
import { PopoverArrow, PopoverDescription, PopoverPopup, PopoverPositioner, PopoverTitle } from "#ui/popover"

const PopoverWithArrowMessage = UiSchema.TaggedEnum({
  RequestedOpenPopover: {},
  RequestedClosePopover: {},
  ClickedCopy: {}
})

const inputClass =
  "h-8.5 w-full rounded-md border border-input bg-background px-2.5 text-[13px] font-normal shadow-sm outline-none " +
  "transition-[border-color,box-shadow] duration-150 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/20"

export const PopoverWithArrow = Html.component({
  name: "PopoverWithArrow",
  model: Schema.Struct({ open: Schema.Boolean, copied: Schema.Boolean }),
  message: PopoverWithArrowMessage
}).make({
  init: () => ({ open: false, copied: false }),
  update: {
    RequestedOpenPopover: ($) => $.evolve({ open: true, copied: false }),
    RequestedClosePopover: ($) => $.evolve({ open: false }),
    ClickedCopy: ($) => $.evolve({ copied: true })
  },
  view: (h, model) =>
    Popover(h, {
      // The arrow sits in the gap, so leave room for it.
      props: { open: model.open, sideOffset: 12 },
      onEmit: {
        RequestedOpen: () => PopoverWithArrowMessage.RequestedOpenPopover(),
        RequestedClose: () => PopoverWithArrowMessage.RequestedClosePopover(),
        Settled: () => undefined
      },
      view: (popover) =>
        h.div(
          popover.trigger({ element: h.button.class(buttonVariants({ variant: "outline" })) }).children("Share"),
          popover.portal(h.div)?.children(
            PopoverPositioner(h, popover).children(
              PopoverPopup(h, popover).children(
                // The kit gives the arrow its place along the edge; the styles give it its size.
                PopoverArrow(h, popover),
                PopoverTitle(h, popover).children("Share link"),
                PopoverDescription(h, popover).children(
                  "Anyone with this link can view the document."
                ),
                h.div.class("mt-1 flex items-center gap-2").children(
                  h.input.class(inputClass).attrs({ readonly: "", "aria-label": "Link" }).value("https://example.com/d/4f2a9c"),
                  h.button.class(buttonVariants({ size: "sm" }))
                    .on("click", PopoverWithArrowMessage.ClickedCopy())
                    .children(model.copied ? "Copied" : "Copy")
                )
              )
            )
          )
        )
    })
})
