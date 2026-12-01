import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Checkbox, CheckboxGroup } from "@effect/ui-kit"
import { Schema } from "effect"
import { CheckboxIndicator, CheckboxRoot } from "#ui/checkbox"
import { CheckboxGroupItem, CheckboxGroupLegend, CheckboxGroupMembers, CheckboxGroupRoot } from "#ui/checkbox-group"

const CheckboxGroupDisabledMessage = UiSchema.TaggedEnum({
  UpdatedSections: { value: Schema.Array(Schema.String) },
  UpdatedExports: { value: Schema.Array(Schema.String) }
})

const sections = [
  { value: "summary", label: "Summary", locked: true },
  { value: "charts", label: "Charts", locked: false },
  { value: "appendix", label: "Appendix", locked: false }
]

const formats = ["PDF", "CSV", "JSON"]

export const CheckboxGroupDisabled = Html.component({
  name: "CheckboxGroupDisabled",
  model: Schema.Struct({ sections: Schema.Array(Schema.String), formats: Schema.Array(Schema.String) }),
  message: CheckboxGroupDisabledMessage
}).make({
  init: () => ({ sections: ["summary", "charts"], formats: ["PDF"] }),
  update: {
    UpdatedSections: ($, { value }) => $.evolve({ sections: value }),
    UpdatedExports: ($, { value }) => $.evolve({ formats: value })
  },
  view: (h, model) =>
    h.div.class("grid grid-cols-2 items-start gap-12").children(
      // A disabled member keeps its state when the parent ticks or unticks the rest.
      CheckboxGroup(h, {
        key: "sections",
        props: { value: model.sections, allValues: sections.map(({ value }) => value) },
        onEmit: { Updated: ({ value }) => CheckboxGroupDisabledMessage.UpdatedSections({ value }) },
        view: (checkboxGroup) =>
          CheckboxGroupRoot(h, checkboxGroup).attr("aria-label", "Report sections").children(
            CheckboxGroupItem(h).children(
              Checkbox(h, {
                key: "all-sections",
                props: { parent: true },
                view: (checkbox) =>
                  CheckboxRoot(h, checkbox).children(CheckboxIndicator(h, checkbox))
              }),
              "Report sections"
            ),
            CheckboxGroupMembers(h).children(
              sections.map(({ label, locked, value }) =>
                CheckboxGroupItem(h).children(
                  Checkbox(h, {
                    key: value,
                    props: { value, disabled: locked },
                    view: (checkbox) =>
                      CheckboxRoot(h, checkbox).children(CheckboxIndicator(h, checkbox))
                  }),
                  locked ? `${label} (always included)` : label
                )
              )
            )
          )
      }),
      CheckboxGroup(h, {
        key: "formats",
        props: { value: model.formats, disabled: true },
        onEmit: { Updated: ({ value }) => CheckboxGroupDisabledMessage.UpdatedExports({ value }) },
        view: (checkboxGroup) =>
          CheckboxGroupRoot(h, checkboxGroup).attr("aria-labelledby", "checkbox-group-formats")
            .children(
              CheckboxGroupLegend(h).attr("id", "checkbox-group-formats").children(
                "Export formats (disabled group)"
              ),
              formats.map((format) =>
                CheckboxGroupItem(h).children(
                  Checkbox(h, {
                    key: format,
                    props: { value: format },
                    view: (checkbox) =>
                      CheckboxRoot(h, checkbox).children(CheckboxIndicator(h, checkbox))
                  }),
                  format
                )
              )
            )
      })
    )
})
