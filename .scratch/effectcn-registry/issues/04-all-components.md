# 04: Every component in the Registry

**What to build:** One Registry item per Component file, generated from the source: `registryDependencies` from its `#ui/*` imports (as `@effectcn/<slug>`), `dependencies` from its bare imports (excluding the kit and effect, which the guide installs). `/r/registry.json` indexes all items as a flat registry (no `content` in its files arrays). Every item works whatever `style` a project's components.json names. `pnpm test:registry` installs and type-checks every item (e.g. date-picker pulls calendar and date-field).

**Blocked by:** 03

**Status:** ready-for-agent

- [ ] /r/<slug>.json for every src/ui file, plus /r/registry.json
- [ ] Generated dependencies match the imports (test)
- [ ] `pnpm test:registry` installs all items and tsc passes
