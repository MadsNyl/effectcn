import type { ComponentEntry } from "#lib/registry"
import source from "../../ui/virtual-keyboard.ts?code"
import { VirtualKeyboardComposer } from "./examples/VirtualKeyboardComposer.ts"
import virtualKeyboardComposerCode from "./examples/VirtualKeyboardComposer.ts?code"
import { VirtualKeyboardSimulator } from "./examples/VirtualKeyboardSimulator.ts"
import virtualKeyboardSimulatorCode from "./examples/VirtualKeyboardSimulator.ts?code"
import { VirtualKeyboardTextField } from "./examples/VirtualKeyboardTextField.ts"
import virtualKeyboardTextFieldCode from "./examples/VirtualKeyboardTextField.ts?code"
import { VirtualKeyboardWatch } from "./examples/VirtualKeyboardWatch.ts"
import virtualKeyboardWatchCode from "./examples/VirtualKeyboardWatch.ts?code"

export const entry: ComponentEntry = {
  slug: "virtual-keyboard",
  name: "VirtualKeyboard",
  description:
    "Tells where the software keyboard leaves the page visible, so content fixed to the bottom of the screen can sit above it.",
  kind: "module",
  source,
  examples: [
    {
      id: "simulator",
      title: "Simulator",
      description: "Viewport sizes as three kinds of browser report them, fed to the pure step function. No device needed.",
      code: virtualKeyboardSimulatorCode,
      render: (h) => VirtualKeyboardSimulator(h, {})
    },
    {
      id: "composer",
      title: "A bar above the keyboard",
      description: "KeyboardBar is fixed to the bottom and reads --keyboard-inset, which the TrackKeyboard mount writes on it.",
      code: virtualKeyboardComposerCode,
      render: (h) => VirtualKeyboardComposer(h, {})
    },
    {
      id: "watch",
      title: "Live readout",
      description: "A mount of your own over the watch Stream reports each band to the Model. On a desktop it stays closed.",
      code: virtualKeyboardWatchCode,
      render: (h) => VirtualKeyboardWatch(h, {})
    },
    {
      id: "text-field",
      title: "Which controls open a keyboard",
      description: "textFieldOf tells a text field from every other control. Tab through them.",
      code: virtualKeyboardTextFieldCode,
      render: (h) => VirtualKeyboardTextField(h, {})
    }
  ],
  parts: [
    { name: "step(state, sample)", description: "Pure: one Sample of the viewport's sizes in, the next State and the visible Band (or null) out." },
    { name: "initialState(layout)", description: "The State to start from, taken from the layout viewport before any keyboard is up." },
    { name: "watch(node)", description: "A Stream of the band for the node's document: when it starts, then each time it changes." },
    { name: "TrackKeyboard()", description: "A stream mount that writes --keyboard-inset on its node and reports each band." },
    { name: "textFieldOf(target)", description: "The text field a target stands for, or null: the fields whose focus opens the keyboard." },
    { name: "Band", description: "Schema of { top, bottom, inset, resizing }: the part of the screen left visible." }
  ],
  props: [
    { name: "band.top / band.bottom", type: "number", description: "The band's edges, in pixels from the top of the layout viewport." },
    { name: "band.inset", type: "number", description: "The height below bottom that the keyboard covers. 0 while the layout viewport follows the keyboard." },
    { name: "band.resizing", type: "boolean", description: "The layout viewport follows the keyboard and hasn't caught up, so the page is still moving." },
    { name: "sample.layoutWidth / layoutHeight", type: "number", description: "The layout viewport: clientWidth and innerHeight." },
    { name: "sample.visualHeight / visualTop / scale", type: "number", description: "visualViewport's height, offsetTop and scale." },
    { name: "sample.smallViewportHeight", type: "number", description: "The height of 100svh." },
    { name: "sample.android", type: "boolean", description: "The browser runs on Android, where the keyboard can resize the page." },
    { name: "sample.focused", type: "boolean", description: "A text field has focus. Without one there is never a band." }
  ],
  dataAttributes: [
    { name: "--keyboard-inset", description: "Written inline by TrackKeyboard on its node while a keyboard is up, and removed otherwise: read it as var(--keyboard-inset, 0px)." }
  ]
}
