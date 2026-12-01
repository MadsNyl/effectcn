import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Popover } from "@effect/ui-kit"
import { Schema } from "effect"
import { buttonVariants } from "#ui/button"
import { PopoverDescription, PopoverPopup, PopoverPositioner, PopoverTitle } from "#ui/popover"

const Dimension = Schema.Literals(["width", "maxWidth", "height"])

const PopoverFormMessage = UiSchema.TaggedEnum({
  RequestedOpenPopover: {},
  RequestedClosePopover: {},
  UpdatedDimension: { name: Dimension, value: Schema.String }
})

const fields = [
  { name: "width", label: "Width" },
  { name: "maxWidth", label: "Max. width" },
  { name: "height", label: "Height" }
] as const

const labelClass = "grid grid-cols-[5.5rem_1fr] items-center gap-3 text-[13px] font-medium"
const inputClass =
  "h-8.5 w-full rounded-md border border-input bg-background px-2.5 text-[13px] font-normal shadow-sm outline-none " +
  "transition-[border-color,box-shadow] duration-150 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/20"

export const PopoverForm = Html.component({
  name: "PopoverForm",
  model: Schema.Struct({
    open: Schema.Boolean,
    width: Schema.String,
    maxWidth: Schema.String,
    height: Schema.String
  }),
  message: PopoverFormMessage
}).make({
  init: () => ({ open: false, width: "100%", maxWidth: "300px", height: "25px" }),
  update: {
    RequestedOpenPopover: ($) => $.evolve({ open: true }),
    RequestedClosePopover: ($) => $.evolve({ open: false }),
    UpdatedDimension: ($, { name, value }) => $.evolve({ [name]: value })
  },
  view: (h, model) =>
    Popover(h, {
      props: { open: model.open, sideOffset: 8, align: "start" },
      onEmit: {
        RequestedOpen: () => PopoverFormMessage.RequestedOpenPopover(),
        RequestedClose: () => PopoverFormMessage.RequestedClosePopover(),
        Settled: () => undefined
      },
      view: (popover) =>
        h.div.class("flex flex-col items-center gap-3.5").children(
          popover.trigger({ element: h.button.class(buttonVariants({ variant: "outline" })) }).children(
            "Dimensions"
          ),
          h.p.class("m-0 text-xs text-muted-foreground tabular-nums").children(`${model.width} × ${model.height}, at most ${model.maxWidth}`),
          popover.portal(h.div)?.children(
            PopoverPositioner(h, popover).children(
              PopoverPopup(h, popover).children(
                PopoverTitle(h, popover).children("Dimensions"),
                PopoverDescription(h, popover).children("Set the size of the layer."),
                h.div.class("mt-1 flex flex-col gap-2").children(
                  ...fields.map(({ label, name }) =>
                    h.label.class(labelClass).children(
                      label,
                      h.input.class(inputClass)
                        .value(model[name])
                        .on("input", ({ value }) => PopoverFormMessage.UpdatedDimension({ name, value }))
                    )
                  )
                )
              )
            )
          )
        )
    })
})
