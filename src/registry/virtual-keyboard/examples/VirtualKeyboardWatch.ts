import { Mount, UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { VirtualKeyboard } from "@effect/ui-kit"
import { Schema } from "effect"

const VirtualKeyboardWatchMessage = UiSchema.TaggedEnum({
  ChangedBand: { band: Schema.NullOr(VirtualKeyboard.Band) }
})

// `watch` writes nothing, so a mount of your own decides what a band does.
const WatchKeyboard = Mount.makeStream(
  "WatchKeyboard",
  { args: {} },
  (node: HTMLElement) => VirtualKeyboard.watch(node)
)

export const VirtualKeyboardWatch = Html.component({
  name: "VirtualKeyboardWatch",
  model: Schema.Struct({ band: Schema.NullOr(VirtualKeyboard.Band), reports: Schema.Number }),
  message: VirtualKeyboardWatchMessage,
  // A band is a measurement: after Back the mount reports it again.
  restore: (model) => ({ ...model, band: null })
}).make({
  init: () => ({ band: null, reports: 0 }),
  update: {
    ChangedBand: ($, { band }) => $.evolve({ band, reports: (reports) => reports + 1 })
  },
  view: (h, model) => {
    const facts = [
      ["Keyboard", model.band === null ? "Closed" : "Up"],
      ["Visible band", model.band === null ? "–" : `${model.band.top}px to ${model.band.bottom}px`],
      ["Inset", model.band === null ? "–" : `${model.band.inset}px`],
      ["Resizing", model.band === null ? "–" : String(model.band.resizing)],
      ["Reports", String(model.reports)]
    ] as const
    return h.div
      .class("flex w-full max-w-xs flex-col gap-3")
      .onMount(WatchKeyboard().pipe(Mount.map((band) => VirtualKeyboardWatchMessage.ChangedBand({ band }))))
      .children(
        h.input
          .class("h-8 rounded-md border border-input bg-background px-3 text-[13px]")
          .attrs({ placeholder: "Focus me on a touch device", "aria-label": "Text field" }),
        h.dl.class("grid grid-cols-[auto_1fr] gap-x-6 gap-y-1.5 rounded-md border px-3.5 py-3 text-[13px]").children(
          facts.flatMap(([name, value]) => [
            h.dt.key(`${name}-name`).class("text-muted-foreground").children(name),
            h.dd.key(`${name}-value`).class("text-right font-mono text-xs tabular-nums").children(value)
          ])
        )
      )
  }
})
