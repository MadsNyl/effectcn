/**
 * effectcn's infrastructure: the Vite site on Railway, and (once a domain is
 * bought at domeneshop.no) its custom domain with the DNS records published
 * through Domeneshop's API.
 *
 *   pnpm deploy            # alchemy deploy --stage prod
 *
 * EFFECTCN_DOMAIN unset: the site is served at its *.up.railway.app address.
 * EFFECTCN_DOMAIN=www.example.no: Railway gets the custom domain and the
 * CNAME + TXT records are written to the example.no zone at Domeneshop.
 */
import * as Railway from "@alchemy.run/railway"
import * as Alchemy from "alchemy"
import * as Config from "effect/Config"
import * as Effect from "effect/Effect"
import * as Layer from "effect/Layer"
import * as Option from "effect/Option"
import * as Domeneshop from "./src/Domeneshop.ts"

export default Alchemy.Stack(
  "effectcn",
  {
    providers: Layer.mergeAll(Railway.providers(), Domeneshop.providers()),
    state: Alchemy.localState()
  },
  Effect.gen(function*() {
    const domain = yield* Config.option(Config.String("EFFECTCN_DOMAIN"))

    const site = yield* Railway.Website.Vite("Web", {
      // The app is the parent folder: `vite build` there, output in `dist`.
      rootDir: "..",
      ...(Option.isSome(domain)
        // Pin the zone, so the provider can only ever write to this one domain.
        ? { domain: { name: domain.value, dns: Domeneshop.Adapter({ zone: domain.value.split(".").slice(-2).join(".") }) } }
        : {})
    })

    return { url: site.url }
  })
)
