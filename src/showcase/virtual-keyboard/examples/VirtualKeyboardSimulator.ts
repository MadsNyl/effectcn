import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { VirtualKeyboard } from "@effect/ui-kit"
import { Schema } from "effect"
import { Button } from "#ui/button"

const Behavior = Schema.Literals(["overlays", "resizes", "catching-up"])

type Behavior = typeof Behavior.Type

const VirtualKeyboardSimulatorMessage = UiSchema.TaggedEnum({
  PressedBehavior: { behavior: Behavior },
  PressedToggleFocus: {},
  UpdatedKeyboardHeight: { value: Schema.String }
})

const behaviors: Record<Behavior, { readonly label: string; readonly note: string }> = {
  overlays: {
    label: "Overlays the page",
    note: "iOS Safari: only the visual viewport shrinks, so fixed content needs the inset."
  },
  resizes: {
    label: "Resizes the page",
    note: "Android Chrome: the layout viewport shrinks with the keyboard, so the inset is 0."
  },
  "catching-up": {
    label: "Still resizing",
    note: "The layout viewport follows the keyboard and hasn't caught up yet: resizing is true."
  }
}

const screen = { width: 360, height: 640 }

const closed: VirtualKeyboard.Sample = {
  layoutWidth: screen.width,
  layoutHeight: screen.height,
  visualHeight: screen.height,
  visualTop: 0,
  scale: 1,
  smallViewportHeight: screen.height,
  android: false,
  focused: false
}

// The sizes each kind of browser reports with a keyboard `keyboard` pixels tall.
const sampleOf = (behavior: Behavior, keyboard: number, focused: boolean): VirtualKeyboard.Sample => {
  if (!focused) return closed
  const visualHeight = screen.height - keyboard
  switch (behavior) {
    case "overlays":
      return { ...closed, focused, visualHeight }
    case "resizes":
      return {
        ...closed,
        focused,
        android: true,
        visualHeight,
        layoutHeight: visualHeight,
        smallViewportHeight: visualHeight
      }
    case "catching-up":
      return {
        ...closed,
        focused,
        android: true,
        visualHeight,
        layoutHeight: screen.height - keyboard / 2,
        smallViewportHeight: visualHeight
      }
  }
}

const percent = (pixels: number): string => `${(pixels / screen.height) * 100}%`

export const VirtualKeyboardSimulator = Html.component({
  name: "VirtualKeyboardSimulator",
  model: Schema.Struct({ behavior: Behavior, focused: Schema.Boolean, keyboard: Schema.Number }),
  message: VirtualKeyboardSimulatorMessage
}).make({
  init: () => ({ behavior: "overlays", focused: true, keyboard: 280 }),
  update: {
    PressedBehavior: ($, { behavior }) => $.evolve({ behavior }),
    PressedToggleFocus: ($) => $.evolve({ focused: (focused) => !focused }),
    UpdatedKeyboardHeight: ($, { value }) => $.evolve({ keyboard: Number(value) })
  },
  view: (h, model) => {
    const sample = sampleOf(model.behavior, model.keyboard, model.focused)
    // `step` is pure: the state before the keyboard, and one sample of sizes.
    const { band } = VirtualKeyboard.step(VirtualKeyboard.initialState(closed), sample)
    return h.div.class("flex flex-wrap items-start justify-center gap-8").children(
      h.div
        .class("relative h-96 w-54 shrink-0 overflow-hidden rounded-[1.75rem] border-4 border-foreground/80 bg-background")
        .attr("aria-hidden", "true")
        .children(
          h.div
            .class("absolute inset-x-0 top-0 border-b border-dashed border-input transition-[height] duration-150")
            .style({ height: percent(sample.layoutHeight) })
            .children(
              h.div
                .class("absolute inset-x-2 mb-2 rounded-md border border-input bg-background px-2.5 py-1.5 text-xs text-muted-foreground shadow-sm transition-[bottom] duration-150")
                .style({ bottom: percent(band?.inset ?? 0) })
                .children("Message")
            ),
          band !== null &&
            h.div
              .class("absolute inset-x-0 flex items-start justify-center bg-brand-wash/70 pt-3 text-[11px] font-medium text-muted-foreground transition-[top,height] duration-150")
              .style({ top: percent(band.top), height: percent(band.bottom - band.top) })
              .children("visible band"),
          h.div
            .class("absolute inset-x-0 bottom-0 flex items-center justify-center overflow-hidden bg-muted text-[11px] text-muted-foreground transition-[height] duration-150")
            .style({ height: percent(model.focused ? model.keyboard : 0) })
            .children("keyboard")
        ),
      h.div.class("flex w-72 flex-col items-start gap-3").children(
        h.div.class("flex flex-col items-start gap-1").attrs({ role: "group", "aria-label": "Browser" }).children(
          Behavior.literals.map((behavior) =>
            Button(h, {
              variant: behavior === model.behavior ? "secondary" : "ghost",
              size: "sm",
              onPress: VirtualKeyboardSimulatorMessage.PressedBehavior({ behavior })
            }).attr("aria-pressed", behavior === model.behavior ? "true" : "false").children(behaviors[behavior].label)
          )
        ),
        h.p.class("min-h-10 text-xs text-muted-foreground").children(behaviors[model.behavior].note),
        h.label.class("grid w-full gap-1.5 text-xs text-muted-foreground tabular-nums").children(
          `Keyboard height ${model.keyboard}px`,
          h.input
            .class("accent-brand")
            .attrs({ type: "range", min: "80", max: "400", step: "10" })
            .value(String(model.keyboard))
            .on("input", ({ value }) => VirtualKeyboardSimulatorMessage.UpdatedKeyboardHeight({ value }))
        ),
        Button(h, { variant: "outline", size: "sm", onPress: VirtualKeyboardSimulatorMessage.PressedToggleFocus() })
          .children(model.focused ? "Blur the text field" : "Focus the text field"),
        h.pre.class("w-full rounded-md bg-muted px-3 py-2 font-mono text-xs leading-relaxed").children(
          band === null
            ? "band: null"
            : `band: {\n  top: ${band.top},\n  bottom: ${band.bottom},\n  inset: ${band.inset},\n  resizing: ${band.resizing}\n}`
        )
      )
    )
  }
})
