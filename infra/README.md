# Deploying effectcn

Infrastructure as code with [Alchemy](https://alchemy.run) v2 (the Effect-native
one; "alchemy-effect" was merged into it). `alchemy.run.ts` declares:

- `Railway.Website.Vite("Web")`: builds the app in the parent folder with
  `vite build` and serves `dist` from one Railway service, with the
  single-page-app fallback to `index.html`.
- A custom domain, when `EFFECTCN_DOMAIN` is set. Railway asks for a routing
  `CNAME` and an ownership `TXT`; `src/Domeneshop.ts` is a small Alchemy
  provider that writes both to the domain's zone through Domeneshop's API.

## One-time setup

1. Railway: create an **account or workspace token** at
   <https://railway.com/account/tokens>. A project token won't do, because
   Alchemy creates the project.
2. Buy the domain at domeneshop.no and keep Domeneshop's DNS service.
3. Domeneshop: create an API token and secret at
   <https://www.domeneshop.no/admin?view=api>.
4. Put them in `infra/.env` (gitignored):

   ```sh
   RAILWAY_API_TOKEN=...
   DOMENESHOP_TOKEN=...
   DOMENESHOP_SECRET=...
   EFFECTCN_DOMAIN=www.example.no
   ```

## Deploy

```sh
cd infra
pnpm install
pnpm run plan      # shows what would change
pnpm run deploy    # pnpm test:registry, then alchemy deploy --stage prod
```

`deploy` first runs the parent's `pnpm test:registry` (also `pnpm run
test:registry` here): it builds the site, installs every Registry item into a
new project with the shadcn CLI and type-checks and builds that project. If an
item no longer installs or type-checks, the deploy stops before Alchemy runs.
It needs the parent's dependencies installed and the network. `plan` and
`destroy` don't run it.

CI (`.github/workflows/ci.yml`) runs typecheck, tests, build and
`test:registry` on every push to `main` and every pull request.

Without `EFFECTCN_DOMAIN` the site is served at its `*.up.railway.app`
address, so the first deploy can happen before the domain exists.

## The root domain

Use `www.<domain>` as the address. Railway gives no fixed IP, so the root
needs an ALIAS/ANAME record, and Domeneshop's API doesn't document one. In the
Domeneshop control panel, forward the root to `www` ("www-videresending").

## Not yet exercised

The stack type-checks and `alchemy plan` runs until it asks for
`RAILWAY_API_TOKEN`. Nothing has been deployed, so these are unconfirmed:

- the Railway provider is beta (`2.0.0-beta.87`);
- whether one `deploy` waits for the domain's verification and certificate, or
  a second run is needed;
- `src/Domeneshop.ts` against the live API.

State is local (`infra/.alchemy/`, gitignored). Deploying from CI needs a
remote state store instead.
