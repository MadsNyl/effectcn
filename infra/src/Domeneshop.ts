/**
 * A small Alchemy provider for Domeneshop (domeneshop.no) DNS, so that
 * `domain.dns: Domeneshop.Adapter()` on a Railway website publishes the
 * routing CNAME and the ownership TXT that Railway asks for.
 *
 * API: https://api.domeneshop.no/docs/ (HTTP Basic: token as the user, secret
 * as the password). Create the pair at https://www.domeneshop.no/admin?view=api
 * and pass it as DOMENESHOP_TOKEN and DOMENESHOP_SECRET.
 */
import {
  adapterLayer,
  DnsAdapterError,
  isHostnameTarget,
  normalizeDnsName,
  type DnsAdapter,
  type DnsConfig,
  type DnsRecord,
  type DnsRecordType
} from "alchemy/DNS/Adapter"
import * as Provider from "alchemy/Provider"
import * as RemovalPolicy from "alchemy/RemovalPolicy"
import { Resource } from "alchemy/Resource"
import * as Config from "effect/Config"
import * as Data from "effect/Data"
import * as Effect from "effect/Effect"
import * as Layer from "effect/Layer"
import * as Redacted from "effect/Redacted"

const API = "https://api.domeneshop.no/v0"

export class DomeneshopError extends Data.TaggedError("DomeneshopError")<{
  readonly message: string
  readonly status?: number
}> {}

const credentials = Config.all({
  token: Config.Redacted("DOMENESHOP_TOKEN"),
  secret: Config.Redacted("DOMENESHOP_SECRET")
})

const request = <A>(method: string, path: string, body?: unknown): Effect.Effect<A | undefined, DomeneshopError> =>
  Effect.gen(function*() {
    const { token, secret } = yield* Effect.mapError(
      Effect.gen(function*() {
        return yield* credentials
      }),
      () => new DomeneshopError({ message: "Set DOMENESHOP_TOKEN and DOMENESHOP_SECRET (domeneshop.no/admin?view=api)." })
    )
    const auth = Buffer.from(`${Redacted.value(token)}:${Redacted.value(secret)}`).toString("base64")
    const response = yield* Effect.tryPromise({
      try: () =>
        fetch(`${API}${path}`, {
          method,
          headers: { Authorization: `Basic ${auth}`, "Content-Type": "application/json" },
          ...(body === undefined ? {} : { body: JSON.stringify(body) })
        }),
      catch: (cause) => new DomeneshopError({ message: `Domeneshop ${method} ${path}: ${String(cause)}` })
    })
    if (response.status === 404) return undefined as A | undefined
    if (!response.ok) {
      const text = yield* Effect.promise(() => response.text().catch(() => ""))
      return yield* new DomeneshopError({
        message: `Domeneshop ${method} ${path}: ${response.status} ${text}`,
        status: response.status
      })
    }
    if (response.status === 204) return undefined as A | undefined
    return (yield* Effect.promise(() => response.json())) as A | undefined
  })

interface ApiDomain {
  readonly id: number
  readonly domain: string
}

interface ApiRecord {
  readonly id: number
  readonly host: string
  readonly type: string
  readonly data: string
  readonly ttl: number
}

export interface RecordListProps {
  /** The domain that owns the records, e.g. `example.no`. Inferred from each hostname when omitted. */
  zone?: string
  /** Records to publish, with fully qualified names. */
  records: Array<DnsRecord>
}

export interface RecordListEntry {
  domainId: number
  /** Host relative to the domain, `@` for the root. */
  host: string
  type: DnsRecordType
  value: string
}

export interface RecordListAttributes {
  records: Array<RecordListEntry>
}

export type RecordList = Resource<
  "Domeneshop.RecordList",
  RecordListProps,
  RecordListAttributes,
  never,
  Providers
>

/** A list of DNS records in a Domeneshop domain. It only ever touches records it published. */
export const RecordList = Resource<RecordList>("Domeneshop.RecordList")

const strip = (value: string) => value.replace(/^"|"$/g, "")
const normalizeValue = (type: DnsRecordType, value: string) =>
  type === "TXT" ? strip(value) : normalizeDnsName(value)

const findDomain = (pinned: string | undefined, hostname: string) =>
  Effect.gen(function*() {
    const domains = (yield* request<Array<ApiDomain>>("GET", "/domains")) ?? []
    const candidates = pinned === undefined
      ? hostname.split(".").map((_, index, labels) => labels.slice(index).join(".")).filter((name) => name.includes("."))
      : [normalizeDnsName(pinned)]
    for (const name of candidates) {
      const domain = domains.find((entry) => entry.domain.toLowerCase() === name)
      if (domain !== undefined) return domain
    }
    return yield* new DomeneshopError({
      message: `No Domeneshop domain contains "${hostname}". Buy it first, or pass "zone".`
    })
  })

const relativeHost = (hostname: string, domain: string) =>
  hostname === domain ? "@" : hostname.slice(0, -(domain.length + 1))

const liveRecords = (entry: Pick<RecordListEntry, "domainId" | "host" | "type">) =>
  request<Array<ApiRecord>>(
    "GET",
    `/domains/${entry.domainId}/dns?host=${encodeURIComponent(entry.host)}&type=${entry.type}`
  ).pipe(Effect.map((records) => records ?? []))

const matches = (entry: RecordListEntry) => (record: ApiRecord) =>
  normalizeValue(entry.type, record.data) === entry.value

const ensure = (entry: RecordListEntry, ttl: number | undefined) =>
  Effect.gen(function*() {
    const live = yield* liveRecords(entry)
    if (live.some(matches(entry))) return
    // A host holds one CNAME: replace a differing one rather than add beside it.
    if (entry.type === "CNAME") {
      yield* Effect.forEach(live, (record) => request("DELETE", `/domains/${entry.domainId}/dns/${record.id}`))
    }
    yield* request("POST", `/domains/${entry.domainId}/dns`, {
      host: entry.host,
      type: entry.type,
      data: entry.value,
      ttl: ttl ?? 300
    })
  })

const remove = (entry: RecordListEntry) =>
  Effect.gen(function*() {
    const live = yield* liveRecords(entry)
    yield* Effect.forEach(
      live.filter(matches(entry)),
      (record) => request("DELETE", `/domains/${entry.domainId}/dns/${record.id}`)
    )
  })

const keyOf = (entry: RecordListEntry) => `${entry.domainId}|${entry.host}|${entry.type}|${entry.value}`

export const RecordListProvider = () =>
  Provider.succeed(RecordList, {
    read: Effect.fn(function*({ output }) {
      if (output === undefined) return undefined
      const present = yield* Effect.forEach(output.records, (entry) =>
        liveRecords(entry).pipe(Effect.map((live) => (live.some(matches(entry)) ? [entry] : []))))
      return { records: present.flat() }
    }),

    reconcile: Effect.fn(function*({ news, output, session }) {
      const desired = new Map<string, { entry: RecordListEntry; ttl: number | undefined }>()
      for (const record of news.records) {
        const hostname = normalizeDnsName(record.name)
        const domain = yield* findDomain(news.zone, hostname)
        const entry: RecordListEntry = {
          domainId: domain.id,
          host: relativeHost(hostname, domain.domain.toLowerCase()),
          type: record.type,
          value: normalizeValue(record.type, record.value)
        }
        desired.set(keyOf(entry), { entry, ttl: record.ttl })
      }
      const stale = (output?.records ?? []).filter((entry) => !desired.has(keyOf(entry)))
      yield* Effect.forEach(stale, remove, { discard: true })
      yield* Effect.forEach(desired.values(), ({ entry, ttl }) => ensure(entry, ttl), { discard: true })
      yield* session.note(`${desired.size} record(s)`)
      return { records: [...desired.values()].map(({ entry }) => entry) }
    }),

    delete: Effect.fn(function*({ output }) {
      yield* Effect.forEach(output.records, remove, { discard: true })
    })
  })

export const DOMENESHOP_DNS = "Domeneshop.DNS"

/**
 * `domain.dns: Domeneshop.Adapter()` on a website's custom domain. Pass the
 * domain as `zone` to skip the lookup by hostname.
 */
export const Adapter = (options: { readonly zone?: string } = {}): DnsConfig<typeof DOMENESHOP_DNS> => ({
  type: DOMENESHOP_DNS,
  ...(options.zone === undefined ? {} : { zone: options.zone })
})

const cname = (name: string, hostname: string): DnsRecord => ({ name, type: "CNAME", value: hostname })

const rejectApex = (zone: unknown, name: string) =>
  typeof zone === "string" && normalizeDnsName(zone) === normalizeDnsName(name)
    ? Effect.die(
      new DnsAdapterError({
        message: `Domeneshop's API can't publish a CNAME at the root "${name}". Use www, and forward the root to it ` +
          "in the Domeneshop control panel (or create the ANAME there by hand)."
      })
    )
    : Effect.void

export const adapter = {
  alias: (id, { zone, name, target }) =>
    isHostnameTarget(target)
      ? rejectApex(zone, name).pipe(
        Effect.andThen(
          RecordList(`${id}-CNAME`, {
            zone: zone as string | undefined,
            records: [cname(name, target.hostname as string)]
          } as RecordListProps)
        )
      )
      : RecordList(`${id}-Addresses`, {
        zone: zone as string | undefined,
        records: [
          ...((target.ipv4 ?? []) as Array<string>).map((value): DnsRecord => ({ name, type: "A", value })),
          ...((target.ipv6 ?? []) as Array<string>).map((value): DnsRecord => ({ name, type: "AAAA", value }))
        ]
      } as RecordListProps),
  aliasSet: (id, { zone, names, target }) =>
    RecordList(`${id}-CNAME`, {
      zone: zone as string | undefined,
      records: (names ?? []).map((name) => cname(name, target.hostname as string))
    } as RecordListProps) as never,
  records: (id, { zone, records, retain }) =>
    RecordList(id, { zone: zone as string | undefined, records: records as Array<DnsRecord> } as RecordListProps).pipe(
      retain === true ? RemovalPolicy.retain() : (effect) => effect
    )
} satisfies DnsAdapter<Providers>

export class Providers extends Provider.ProviderCollection<Providers>()("Domeneshop") {}

/** Add to the stack's providers: `Layer.mergeAll(Railway.providers(), Domeneshop.providers())`. */
export const providers = () =>
  Layer.effect(Providers, Provider.collection([RecordList])).pipe(
    Layer.provide(RecordListProvider()),
    Layer.provideMerge(adapterLayer(DOMENESHOP_DNS, adapter))
  )
