# 07: Drift check before every deploy and in CI

**What to build:** The deploy in `infra/` runs `pnpm test:registry` first and stops if any item no longer installs or type-checks. A GitHub Actions workflow on the public repo runs typecheck, tests, build and `test:registry` on pushes and PRs.

**Blocked by:** 04

**Status:** done

- [x] A deliberately broken item makes the deploy script fail before deploying (checked with a stub `alchemy` on PATH: `separator` importing the repo-only `#lib/site` passes the repo's `tsc`, fails `test:registry` at the installed project's `tsc`, deploy exits 1, Alchemy never runs)
- [x] Workflow file valid and green on the PR (valid: `actionlint` passes; green: CI on MadsNyl/effectcn#1 passed, run 46747186034)
