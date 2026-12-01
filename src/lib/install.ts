/**
 * How a component gets into a project: with the shadcn CLI, from the
 * `@effectcn` registry. The Installation guide, the Markdown twins and
 * `pnpm test:registry` all build their commands here, so the docs say what
 * the test runs.
 */

/** The CLI version the docs pin. Moving it is a deliberate change: a release could start rewriting our files. */
export const shadcnVersion = "4.23.1"

/** The command that installs Registry items, namespaced: a bare name would go to the CLI's own registry. */
export const addCommand = (...names: ReadonlyArray<string>): string =>
  `pnpm dlx shadcn@${shadcnVersion} add ${names.map((name) => `@effectcn/${name}`).join(" ")}`
