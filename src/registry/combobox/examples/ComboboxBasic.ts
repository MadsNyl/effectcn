import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Combobox } from "@effect/ui-kit"
import { Schema } from "effect"
import {
  ComboboxClear,
  ComboboxEmpty,
  ComboboxInput,
  ComboboxInputGroup,
  ComboboxItem,
  ComboboxItemIndicator,
  ComboboxList,
  ComboboxPopup,
  ComboboxPositioner,
  ComboboxTrigger
} from "#ui/combobox"

const frameworks = [
  { value: "next", label: "Next.js" },
  { value: "sveltekit", label: "SvelteKit" },
  { value: "nuxt", label: "Nuxt" },
  { value: "remix", label: "Remix" },
  { value: "astro", label: "Astro" },
  { value: "solidstart", label: "SolidStart" }
]

const ComboboxBasicMessage = UiSchema.TaggedEnum({
  RequestedOpenFramework: {},
  RequestedCloseFramework: {},
  PickedFramework: { framework: Schema.NullOr(Schema.String) },
  RequestedInputValueFramework: { text: Schema.String }
})

export const ComboboxBasic = Html.component({
  name: "ComboboxBasic",
  model: Schema.Struct({
    open: Schema.Boolean,
    framework: Schema.NullOr(Schema.String),
    text: Schema.String
  }),
  message: ComboboxBasicMessage
}).make({
  init: () => ({ open: false, framework: null, text: "" }),
  update: {
    RequestedOpenFramework: ($) => $.evolve({ open: true }),
    RequestedCloseFramework: ($) => $.evolve({ open: false }),
    PickedFramework: ($, { framework }) => $.evolve({ framework }),
    RequestedInputValueFramework: ($, { text }) => $.evolve({ text })
  },
  view: (h, model) =>
    Combobox(h, {
      props: {
        open: model.open,
        value: model.framework,
        inputValue: model.text,
        items: frameworks,
        autoHighlight: true,
        sideOffset: 6
      },
      onEmit: {
        RequestedOpen: () => ComboboxBasicMessage.RequestedOpenFramework(),
        RequestedClose: () => ComboboxBasicMessage.RequestedCloseFramework(),
        Picked: ({ value }) =>
          ComboboxBasicMessage.PickedFramework({ framework: typeof value === "string" ? value : null }),
        RequestedInputValue: ({ inputValue }) =>
          ComboboxBasicMessage.RequestedInputValueFramework({ text: inputValue }),
        Highlighted: () => undefined,
        Settled: () => undefined
      },
      view: (combobox) =>
        h.div.children(
          ComboboxInputGroup(h, combobox).children(
            ComboboxInput(h, combobox).attrs({ placeholder: "Select a framework", "aria-label": "Framework" }),
            ComboboxClear(h, combobox),
            ComboboxTrigger(h, combobox)
          ),
          ComboboxPositioner(h, combobox).children(
            ComboboxPopup(h, combobox).children(
              ComboboxEmpty(h, combobox).children("No framework found."),
              ComboboxList(h, combobox).children(
                combobox.items.map(({ label, value }) =>
                  ComboboxItem(h, combobox, { value }).children(
                    label,
                    ComboboxItemIndicator(h, combobox, { value })
                  )
                )
              )
            )
          )
        )
    })
})
