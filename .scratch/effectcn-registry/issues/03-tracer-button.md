# 03: Tracer bullet: install Button from the Registry

**What to build:** The build publishes `/r/base.json` and `/r/button.json` as shadcn registry items (notes: /tmp/effectcn-registry-notes/shadcn-facts.md). Base carries `cn` and the theme CSS (tokens + all 16 themes + Tailwind mapping, as the raw `css` field or files—whatever installs cleanly) and `tailwind-merge`, and deliberately NOT the kit packages. Button depends on base. A test validates every generated item against shadcn's published registry-item schema. A `pnpm test:registry` script scaffolds a fresh project exactly as the Installation guide will (pinned kit from package.json, `imports` field, components.json pointing @effectcn at the locally built /r), runs `shadcn@4.23.1 add @effectcn/button`, checks the installed files are byte-identical to the sources, that the `@custom-variant dark` line is not duplicated, and that `tsc` passes.

**Blocked by:** 01, 02

**Status:** ready-for-agent

- [ ] `pnpm build` emits /r/base.json and /r/button.json
- [ ] Schema test passes in `pnpm test`
- [ ] `pnpm test:registry` passes from a clean machine state (network allowed)
