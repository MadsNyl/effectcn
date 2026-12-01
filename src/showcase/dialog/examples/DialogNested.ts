import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Dialog } from "@effect/ui-kit"
import { Schema } from "effect"
import { buttonVariants } from "#ui/button"
import {
  DialogBackdrop,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogPopup,
  DialogTitle,
  DialogViewport
} from "#ui/dialog"

const DialogNestedMessage = UiSchema.TaggedEnum({
  RequestedOpenSettings: {},
  RequestedCloseSettings: {},
  RequestedOpenConfirm: {},
  RequestedCloseConfirm: {},
  ClickedReset: {}
})

export const DialogNested = Html.component({
  name: "DialogNested",
  model: Schema.Struct({ settings: Schema.Boolean, confirm: Schema.Boolean, resets: Schema.Number }),
  message: DialogNestedMessage
}).make({
  init: () => ({ settings: false, confirm: false, resets: 0 }),
  update: {
    RequestedOpenSettings: ($) => $.evolve({ settings: true }),
    RequestedCloseSettings: ($) => $.evolve({ settings: false, confirm: false }),
    RequestedOpenConfirm: ($) => $.evolve({ confirm: true }),
    RequestedCloseConfirm: ($) => $.evolve({ confirm: false }),
    ClickedReset: ($) => $.evolve({ confirm: false, resets: (resets) => resets + 1 })
  },
  view: (h, model) =>
    Dialog(h, {
      key: "settings",
      props: { open: model.settings },
      onEmit: {
        RequestedOpen: () => DialogNestedMessage.RequestedOpenSettings(),
        RequestedClose: () => DialogNestedMessage.RequestedCloseSettings(),
        Settled: () => undefined
      },
      view: (outerDialog) =>
        h.div(
          outerDialog.trigger(h.button.class(buttonVariants({ variant: "outline" }))).children("Workspace settings"),
          outerDialog.portal(h.div)?.children(
            DialogBackdrop(h, outerDialog),
            DialogViewport(h, outerDialog).children(
              DialogPopup(h, outerDialog).children(
                DialogHeader(h).children(
                  DialogTitle(h, outerDialog).children("Workspace settings"),
                  DialogDescription(h, outerDialog).children(
                    `Settings were reset ${model.resets} ${model.resets === 1 ? "time" : "times"}.`
                  )
                ),
                DialogFooter(h, { class: "justify-between" }).children(
                  // Drawn inside the outer popup, so it is nested: it gets no backdrop
                  // of its own, and only it hears Escape while it is open.
                  Dialog(h, {
                    key: "confirm",
                    props: { open: model.confirm },
                    onEmit: {
                      RequestedOpen: () => DialogNestedMessage.RequestedOpenConfirm(),
                      RequestedClose: () => DialogNestedMessage.RequestedCloseConfirm(),
                      Settled: () => undefined
                    },
                    view: (innerDialog) =>
                      h.div(
                        innerDialog.trigger(h.button.class(buttonVariants({ variant: "ghost" }))).children(
                          "Reset to defaults"
                        ),
                        innerDialog.portal(h.div)?.children(
                          DialogViewport(h, innerDialog).children(
                            DialogPopup(h, innerDialog, { size: "sm" }).children(
                              DialogHeader(h).children(
                                DialogTitle(h, innerDialog).children("Reset every setting?"),
                                DialogDescription(h, innerDialog).children(
                                  "Members keep their access. Everything else goes back to its default."
                                )
                              ),
                              DialogFooter(h).children(
                                innerDialog.close(h.button.class(buttonVariants({ variant: "outline" }))).children(
                                  "Cancel"
                                ),
                                h.button.class(buttonVariants()).on("click", DialogNestedMessage.ClickedReset()).children("Reset")
                              )
                            )
                          )
                        )
                      )
                  }),
                  outerDialog.close(h.button.class(buttonVariants())).children("Done")
                )
              )
            )
          )
        )
    })
})
