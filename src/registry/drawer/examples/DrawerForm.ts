import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Drawer } from "@effect/ui-kit"
import { Schema } from "effect"
import { buttonVariants } from "#ui/button"
import {
  DrawerBackdrop,
  DrawerContent,
  DrawerDescription,
  DrawerFooter,
  DrawerHeader,
  DrawerPopup,
  DrawerTitle,
  DrawerViewport
} from "#ui/drawer"

const Filters = Schema.Struct({ query: Schema.String, assignee: Schema.String })

const DrawerFormMessage = UiSchema.TaggedEnum({
  RequestedOpenDrawer: {},
  RequestedCloseDrawer: {},
  UpdatedQuery: { value: Schema.String },
  UpdatedAssignee: { value: Schema.String },
  SubmittedFilters: {},
  ClickedClear: {}
})

const empty = { query: "", assignee: "" }

const labelClass = "flex flex-col gap-1.5 text-[13px] font-medium"
const inputClass =
  "h-8.5 w-full rounded-md border border-input bg-background px-2.5 text-[13px] font-normal shadow-sm outline-none " +
  "transition-[border-color,box-shadow] duration-150 focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/20"

export const DrawerForm = Html.component({
  name: "DrawerForm",
  model: Schema.Struct({ open: Schema.Boolean, applied: Filters, draft: Filters }),
  message: DrawerFormMessage
}).make({
  init: () => ({ open: false, applied: empty, draft: empty }),
  update: {
    RequestedOpenDrawer: ($) => $.evolve({ open: true, draft: $.model.applied }),
    RequestedCloseDrawer: ($) => $.evolve({ open: false }),
    UpdatedQuery: ($, { value }) => $.evolve({ draft: { ...$.model.draft, query: value } }),
    UpdatedAssignee: ($, { value }) => $.evolve({ draft: { ...$.model.draft, assignee: value } }),
    SubmittedFilters: ($) => $.evolve({ open: false, applied: $.model.draft }),
    ClickedClear: ($) => $.evolve({ draft: empty })
  },
  view: (h, model) => {
    const count = Object.values(model.applied).filter((value) => value !== "").length
    return Drawer(h, {
      props: { open: model.open, swipeDirection: "right" },
      onEmit: {
        RequestedOpen: () => DrawerFormMessage.RequestedOpenDrawer(),
        RequestedClose: () => DrawerFormMessage.RequestedCloseDrawer(),
        Settled: () => undefined,
        Snapped: () => undefined
      },
      view: (drawer) =>
        h.div.class("flex flex-col items-center gap-3.5").children(
          drawer.trigger(h.button.class(buttonVariants({ variant: "outline" }))).children("Filters"),
          h.p.class("m-0 text-xs text-muted-foreground tabular-nums").children(count === 0 ? "No filters applied" : `${count} filters applied`),
          drawer.portal(h.div)?.children(
            DrawerBackdrop(h, drawer),
            DrawerViewport(h, drawer).children(
              DrawerPopup(h, drawer).children(
                h.form.class("flex min-h-0 flex-1 flex-col").on("submit", DrawerFormMessage.SubmittedFilters()).children(
                  DrawerContent(h).children(
                    DrawerHeader(h).children(
                      DrawerTitle(h, drawer).children("Filter issues"),
                      DrawerDescription(h, drawer).children(
                        "Narrow the list down. Swipe right or press Escape to close without applying."
                      )
                    ),
                    h.label.class(labelClass).children(
                      "Title contains",
                      h.input.class(inputClass).attr("placeholder", "login")
                        .value(model.draft.query)
                        .on("input", ({ value }) => DrawerFormMessage.UpdatedQuery({ value }))
                    ),
                    h.label.class(labelClass).children(
                      "Assignee",
                      h.input.class(inputClass).attr("placeholder", "ada")
                        .value(model.draft.assignee)
                        .on("input", ({ value }) => DrawerFormMessage.UpdatedAssignee({ value }))
                    ),
                    DrawerFooter(h).children(
                      h.button.class(buttonVariants({ variant: "ghost" })).attrs({ type: "button" })
                        .on("click", DrawerFormMessage.ClickedClear())
                        .children("Clear"),
                      h.button.class(buttonVariants()).attr("type", "submit").children("Apply filters")
                    )
                  )
                )
              )
            )
          )
        )
    })
  }
})
