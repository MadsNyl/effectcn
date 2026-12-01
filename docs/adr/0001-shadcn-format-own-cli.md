# Use the shadcn registry format, but install with our own CLI

effectcn publishes its Registry as shadcn-format JSON (`registry-item.json`
items), so the shadcn CLI can install our items, and we document our own small
`effectcn add` CLI as the way to install them. Project setup stays a manual
Installation guide; neither CLI runs `init`.

We tested the shadcn CLI (4.23.1) against our items: with `#` aliases in
`components.json` and the `imports` field in `package.json`, it installs our
`.ts` files byte-for-byte and adds nothing React-related. But a bare name
(`shadcn add select`, without `@effectcn/`) always resolves to shadcn's own
built-in registry, which `components.json` cannot override. It quietly writes a
React `select.tsx` beside our `select.ts` and adds Radix and React packages. An
Effect UI project must never end up mixing in React components by a typo, so
the documented command has to resolve bare names to effectcn only.

## Considered options

- **shadcn CLI only**: no CLI to maintain, but the bare-name leak above can't
  be closed from config (only a shell-level `REGISTRY_URL`, which hijacks
  all default-registry traffic).
- **Our own format and CLI**: full freedom, but no tool besides ours could read
  it, and we'd lose the format people and agents already know.

## Consequences

- Generated items must stay valid against shadcn's published
  `registry-item.json` schema; a test enforces this.
- Our CLI reuses the format's resolution rules (`registryDependencies`, CSS
  merge, npm deps) rather than inventing new ones.
- People who prefer the shadcn CLI can still use `@effectcn/<name>`, at their
  own risk of the bare-name leak.
