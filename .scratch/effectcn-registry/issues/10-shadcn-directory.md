# 10: List @effectcn in shadcn's registry directory

**What to build:** After the Registry is deployed at https://www.effectcn.com/r, open a PR from the MadsNyl GitHub account to shadcn-ui/ui adding `@effectcn` to apps/v4/registry/directory.json (validated with `pnpm validate:registries`). Its description says plainly these are Effect UI components, not React. Once merged, the Installation guide can drop the `registries` entry.

**Blocked by:** 04, 06

**Status:** ready-for-agent

- [ ] Live /r/registry.json and items validate against shadcn's schema
- [ ] PR opened from MadsNyl's fork
