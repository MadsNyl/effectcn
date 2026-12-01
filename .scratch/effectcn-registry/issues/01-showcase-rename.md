# 01: Rename the gallery concept to Showcase

**What to build:** "Showcase" (see GLOSSARY.md) replaces every use of "registry" that means a gallery page: the per-component folders, the entry type, its loader module, tests, prerender/markdown code, and AGENTS.md wording (layout section, import paths, "The entry" section). The word "registry" is then free for the install index (ADR 0001). The site renders exactly as before. Also relax the AGENTS.md naming rule: docs may say this is a registry for the shadcn CLI and name that CLI; nothing else names another component library.

**Blocked by:** None (can start immediately)

**Status:** ready-for-agent

- [ ] No identifier, folder or doc sentence uses "registry" for a gallery page
- [ ] `pnpm exec tsc`, `pnpm test`, `pnpm build` pass; built pages unchanged apart from paths in internal code
- [ ] AGENTS.md describes the Showcase layout and the relaxed naming rule
