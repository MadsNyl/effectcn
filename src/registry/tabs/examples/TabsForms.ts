import { UiSchema } from "@effect/ui"
import { Html } from "@effect/ui/html"
import { Tabs } from "@effect/ui-kit"
import { Schema } from "effect"
import { Button } from "#ui/button"
import { TabsIndicator, TabsList, TabsPanel, TabsRoot, TabsTab } from "#ui/tabs"

const input =
  "h-8.5 rounded-md border border-input bg-background px-3 text-[13px] font-normal shadow-sm outline-none " +
  "transition-[border-color,box-shadow] duration-150 focus:border-ring focus:ring-[3px] focus:ring-ring/15"

const TabsFormsMessage = UiSchema.TaggedEnum({
  SelectedTab: { value: Schema.String },
  UpdatedName: { value: Schema.String },
  UpdatedUsername: { value: Schema.String },
  SubmittedAccount: {},
  SubmittedPassword: {}
})

export const TabsForms = Html.component({
  name: "TabsForms",
  model: Schema.Struct({
    tab: Schema.String,
    name: Schema.String,
    username: Schema.String,
    saved: Schema.NullOr(Schema.String)
  }),
  message: TabsFormsMessage
}).make({
  init: () => ({ tab: "account", name: "Ada Lovelace", username: "@ada", saved: null }),
  update: {
    SelectedTab: ($, { value }) => $.evolve({ tab: value, saved: null }),
    UpdatedName: ($, { value }) => $.evolve({ name: value }),
    UpdatedUsername: ($, { value }) => $.evolve({ username: value }),
    SubmittedAccount: ($) => $.evolve({ saved: "Account saved" }),
    SubmittedPassword: ($) => $.evolve({ saved: "Password changed" })
  },
  view: (h, model) =>
    // `keepMounted` keeps the hidden panel in the page, so what's typed in the password form survives a switch.
    Tabs(h, {
      props: { value: model.tab, tabs: [{ value: "account" }, { value: "password" }], keepMounted: true },
      onEmit: { Selected: ({ value }) => TabsFormsMessage.SelectedTab({ value }) },
      view: (tabs) =>
        TabsRoot(h, tabs, { class: "max-w-96" }).children(
          TabsList(h, tabs, { variant: "segmented", fill: true }).children(
            TabsIndicator(h, tabs),
            TabsTab(h, tabs, { value: "account" }).children("Account"),
            TabsTab(h, tabs, { value: "password" }).children("Password")
          ),
          TabsPanel(h, tabs, { value: "account" })?.children(
            h.form.class("flex flex-col gap-3.5 rounded-lg border bg-card p-5 shadow-sm").on("submit", TabsFormsMessage.SubmittedAccount()).children(
              h.h4.class("m-0 text-sm font-semibold").children("Account"),
              h.p.class("m-0 text-[13px] text-muted-foreground").children("Change how you appear to your team."),
              h.label.class("flex flex-col gap-1.5 text-[13px] font-medium").children(
                "Name",
                h.input.class(input).value(model.name)
                  .on("input", ({ value }) => TabsFormsMessage.UpdatedName({ value }))
              ),
              h.label.class("flex flex-col gap-1.5 text-[13px] font-medium").children(
                "Username",
                h.input.class(input).value(model.username)
                  .on("input", ({ value }) => TabsFormsMessage.UpdatedUsername({ value }))
              ),
              h.div.class("flex flex-wrap items-center gap-2.5").children(
                Button(h, { props: { type: "submit" } }).children("Save changes"),
                h.span.class("text-xs text-muted-foreground tabular-nums").children(model.saved)
              )
            )
          ),
          TabsPanel(h, tabs, { value: "password" })?.children(
            h.form.class("flex flex-col gap-3.5 rounded-lg border bg-card p-5 shadow-sm").on("submit", TabsFormsMessage.SubmittedPassword()).children(
              h.h4.class("m-0 text-sm font-semibold").children("Password"),
              h.p.class("m-0 text-[13px] text-muted-foreground").children("You'll be signed out everywhere else."),
              h.label.class("flex flex-col gap-1.5 text-[13px] font-medium").children(
                "Current password",
                h.input.class(input).attrs({ type: "password", autocomplete: "current-password" })
              ),
              h.label.class("flex flex-col gap-1.5 text-[13px] font-medium").children(
                "New password",
                h.input.class(input).attrs({ type: "password", autocomplete: "new-password" })
              ),
              h.div.class("flex flex-wrap items-center gap-2.5").children(
                Button(h, { props: { type: "submit" } }).children("Change password"),
                h.span.class("text-xs text-muted-foreground tabular-nums").children(model.saved)
              )
            )
          )
        )
    })
})
