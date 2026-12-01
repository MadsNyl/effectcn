# effectcn is a shadcn registry; we ship no CLI of our own

effectcn publishes its Registry as shadcn-format JSON under the `@effectcn`
namespace, and people install Registry items with the shadcn CLI
(`shadcn add @effectcn/<name>`). Project setup stays a manual Installation
guide, which includes a hand-written `components.json`; nobody runs
`shadcn init`.

We tested the shadcn CLI (4.23.1) against our items: with `#` aliases in
`components.json` and the `imports` field in `package.json`, it installs our
`.ts` files byte-for-byte and adds nothing React-related. Using it means no CLI,
config file or npm package for us to build and maintain, and a tool people and
their agents already know, with `--dry-run`, `--diff` and `--view` for free.

## Considered options

- **Our own `effectcn add` reading the same JSON**: the only way to guarantee
  a bare name never installs a React component, but a whole program and
  release process to own. Still possible later without changing the format.
- **Our own format and CLI**: no tool besides ours could read it.

## Consequences

- A bare name (`shadcn add select`, without `@effectcn/`) always resolves to
  shadcn's own built-in registry, which `components.json` cannot override. It
  writes a React `select.tsx` beside our `select.ts` and adds React packages.
  Every command we document is namespaced; that is the only guard.
- The base Registry item does not list `@effect/ui` / `@effect/ui-kit`: the
  CLI would `pnpm add` them and silently re-pin a project's Kit snapshot. The
  Installation guide pins them instead, and nothing warns on a mismatch.
- Dark mode uses the `.dark` class, so the `@custom-variant dark` line the CLI
  writes into `tailwind.css` is the one we already have.
- The docs pin the CLI version (`shadcn@4.23.1`); moving it is a deliberate
  change, checked by the drift test, because a release could start rewriting
  our `.ts` files.
- Generated items must validate against shadcn's published
  `registry-item.json` schema; a test enforces this.
