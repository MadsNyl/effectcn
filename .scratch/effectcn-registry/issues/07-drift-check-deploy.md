# 07: Drift check before every deploy and in CI

**What to build:** The deploy in `infra/` runs `pnpm test:registry` first and stops if any item no longer installs or type-checks. A GitHub Actions workflow on the public repo runs typecheck, tests, build and `test:registry` on pushes and PRs.

**Blocked by:** 04

**Status:** ready-for-agent

- [ ] A deliberately broken item makes the deploy script fail before deploying
- [ ] Workflow file valid and green on the PR
