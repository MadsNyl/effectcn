import { Schema } from "effect"

/**
 * Source code highlighted at build time by the `?code` Vite plugin. Each line
 * is a list of `[text, tokenKind?]` pairs.
 */
export const Code = Schema.Struct({
  raw: Schema.String,
  lang: Schema.String,
  lines: Schema.Array(Schema.Array(Schema.Array(Schema.String)))
})
export type Code = typeof Code.Type

/** A snippet written inline, such as a shell command. It isn't highlighted. */
export const plainCode = (raw: string, lang = "bash"): Code => ({
  raw,
  lang,
  lines: raw.split("\n").map((line) => [[line]])
})
