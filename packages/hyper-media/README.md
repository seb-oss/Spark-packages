# @sebspark/hyper-media

A TypeScript library for building hypermedia-driven REST API responses. Designed for use with Express behind a reverse proxy chain (e.g. Kong + GCP Internal ALBs), it constructs correct public-facing URLs from forwarded headers and wraps your data in consistent entity envelopes with HATEOAS links.

---

## Installation

```bash
yarn add @sebspark/hyper-media
```

---

## Concepts

### Entities

Every response is wrapped in an `Entity<T>` envelope:

```typescript
{
  data: T
  links: Record<string, Link>
}
```

Every entity always has a `self` link derived from the incoming request. Additional links are resolved relative to the request context.

### Links

```typescript
interface Link {
  method: Verb
  href: string
  title?: string
  description?: string
  deprecated?: boolean
}

type Verb = 'GET' | 'POST' | 'PUT' | 'PATCH' | 'DELETE'
```

### URL Resolution

URLs are constructed using forwarded headers in the following order:

| Header | Purpose |
|---|---|
| `X-Forwarded-Host` | Public-facing hostname set by Gateway |
| `X-Forwarded-Prefix` | Path prefix accumulated across Load Balancer hops |

By default, hrefs use implicit protocol (`//host/path`); see `useForwardedProto`.

---

## API

### Request type

All functions take only what they read:

```typescript
type RequestLike = Pick<Request, 'get' | 'originalUrl'>
```

An Express `Request` fits, and so does a loose `Partial<Request>` from generated handlers, so no cast is needed. An `undefined` request throws `TypeError: hyper-media: request is required`.

### `resolveUrl(req, url?, options?)`

Constructs a full public-facing URL from the request context.

```typescript
import { resolveUrl } from '@sebspark/hyper-media'

// Self URL (no url arg) — preserves query string
resolveUrl(req)
// => //api.example.com/trading/exchange/v1/orders?status=active

// Absolute path — appended to prefix only
resolveUrl(req, '/health')
// => //api.example.com/trading/exchange/v1/health

// Relative path — appended to prefix + originalUrl
resolveUrl(req, './detail')
// => //api.example.com/trading/exchange/v1/orders/detail

// Parent path — walks up from prefix + originalUrl
resolveUrl(req, '../ping')
// => //api.example.com/trading/exchange/v1/ping

// Bare string — treated as relative (same as ./)
resolveUrl(req, 'detail')
// => //api.example.com/trading/exchange/v1/orders/detail

// Optional: use X-Forwarded-Proto
resolveUrl(req, '/health', { useForwardedProto: true })
// => https://api.example.com/trading/exchange/v1/health
```

By default, URLs are protocol-relative (`//host/path`) for browser compatibility. Set `{ useForwardedProto: true }` to emit `https://host/path` (or whatever `X-Forwarded-Proto` provides).

### `publicOrigin(req, options?)`

Returns the parsed public origin (forwarded host + joined forwarded prefix), without appending the current request path.

```typescript
import { publicOrigin } from '@sebspark/hyper-media'

publicOrigin(req)
// => //api.example.com/trading/exchange/v1

publicOrigin(req, { useForwardedProto: true })
// => https://api.example.com/trading/exchange/v1
```

### `toEntity(req, data, links?)`

Wraps data in an entity envelope with a `self` link and any additional resolved links.

```typescript
import { toEntity } from '@sebspark/hyper-media'

const entity = toEntity(req, order, {
  // string shorthand — defaults to GET
  parent: '/orders',
  // full Link object
  cancel: { method: 'DELETE', href: './cancel', title: 'Cancel order' },
})

// =>
// {
//   data: order,
//   links: {
//     self:   { method: 'GET',    href: '//api.example.com/trading/exchange/v1/orders/123' },
//     parent: { method: 'GET',    href: '//api.example.com/trading/exchange/v1/orders' },
//     cancel: { method: 'DELETE', href: '//api.example.com/trading/exchange/v1/orders/123/cancel', title: 'Cancel order' },
//   }
// }
```

`self` is derived from the request, but callers can override it: the links are spread after it, so `{ self: ... }` wins.

Links accept either a full `Link` object or a string shorthand which defaults to `GET`:

```typescript
// These are equivalent
toEntity(req, data, { parent: '/orders' })
toEntity(req, data, { parent: { method: 'GET', href: '/orders' } })
```

Typed link names are supported when you want strict response shapes:

```typescript
import type { Entity } from '@sebspark/hyper-media'

const entity: Entity<Order, 'cancel' | 'replace'> = toEntity(req, order, {
  cancel: '/orders/1/cancel',
  replace: '/orders/1/replace',
})
```

### `linkTo(req)`

Builds a standalone link, e.g. for list-row `self` links, action links or a `Location` header. Supports `get`, `post`, `put`, `patch` and `delete`.

```typescript
import { linkTo } from '@sebspark/hyper-media'

linkTo(req).get('/orders/1')
// => { method: 'GET', href: '//api.example.com/trading/exchange/v1/orders/1' }
linkTo(req).post('/orders/1/cancel')
// => { method: 'POST', href: '//api.example.com/trading/exchange/v1/orders/1/cancel' }
```

### `resolveLinks(req, links)`

Resolves every `href` with `resolveUrl` and drops `undefined` entries. Use it for links built with root-relative paths.

```typescript
resolveLinks(req, {
  cancel: { method: 'DELETE', href: '/orders/1', title: 'Cancel' },
  replace: undefined,
})
// => { cancel: { method: 'DELETE', href: '//api.example.com/.../orders/1', title: 'Cancel' } }
```

### `toPageLinks(req, { page, pageSize, total })`

Returns only the pagination links (`self`, `first`, `last`, optional `prev`/`next`) for lists that wrap their own envelope. Hrefs are absolute, existing query params are kept, `page` and `pageSize` are set, and `last` is at least page 1 when `total` is 0.

```typescript
import { toPageLinks } from '@sebspark/hyper-media'

const links = toPageLinks(req, { page: 2, pageSize: 10, total: 30 })

// =>
// {
//   self:  { method: 'GET', href: '//api.example.com/.../orders?status=active' },
//   first: { method: 'GET', href: '//api.example.com/.../orders?status=active&page=1&pageSize=10' },
//   last:  { method: 'GET', href: '//api.example.com/.../orders?status=active&page=3&pageSize=10' },
//   prev:  { method: 'GET', href: '//api.example.com/.../orders?status=active&page=1&pageSize=10' },
//   next:  { method: 'GET', href: '//api.example.com/.../orders?status=active&page=3&pageSize=10' },
// }
```

### `toPageListEntity(req, data, page, pageSize, total)`

Wraps a pre-mapped list of entities in a page-based list envelope with pagination links.

The response shape is `{ data, meta, links }`; query params are `page` and `pageSize`.

```typescript
import { toEntity, toPageListEntity } from '@sebspark/hyper-media'

const mappedItems = orders.map((order) =>
  toEntity(req, order, { self: `./${order.id}` })
)

const entity = toPageListEntity(req, mappedItems, page, pageSize, total)

// =>
// {
//   data: [...],
//   meta: { page: 2, pageSize: 10, total: 30 },
//   links: {
//     self:  { method: 'GET', href: '//api.example.com/.../orders?status=active' },
//     first: { method: 'GET', href: '//api.example.com/.../orders?status=active&page=1&pageSize=10' },
//     last:  { method: 'GET', href: '//api.example.com/.../orders?status=active&page=3&pageSize=10' },
//     prev:  { method: 'GET', href: '//api.example.com/.../orders?status=active&page=1&pageSize=10' },
//     next:  { method: 'GET', href: '//api.example.com/.../orders?status=active&page=3&pageSize=10' },
//   }
// }
```

- `prev` is absent on the first page
- `next` is absent on the last page
- Existing query params (filters etc.) are preserved and merged with pagination params

### `toCursorListEntity(req, data, pageSize, nextCursor?, prevCursor?)`

Wraps a pre-mapped list of entities in a cursor-based list envelope.

```typescript
import { toEntity, toCursorListEntity } from '@sebspark/hyper-media'

const mappedItems = orders.map((order) =>
  toEntity(req, order, { self: `./${order.id}` })
)

const entity = toCursorListEntity(req, mappedItems, 10, 'next-abc', 'prev-abc')

// =>
// {
//   data: [...],
//   meta: { pageSize: 10, nextCursor: 'next-abc', prevCursor: 'prev-abc' },
//   links: {
//     self:  { method: 'GET', href: '//api.example.com/.../orders' },
//     first: { method: 'GET', href: '//api.example.com/.../orders' },
//     next:  { method: 'GET', href: '//api.example.com/.../orders?nextCursor=next-abc&pageSize=10' },
//     prev:  { method: 'GET', href: '//api.example.com/.../orders?prevCursor=prev-abc&pageSize=10' },
//   }
// }
```

- `next` is absent when `nextCursor` is not provided
- `prev` is absent when `prevCursor` is not provided
- `first` is the current URL stripped of all cursor and `pageSize` params
- Existing query params (filters etc.) are preserved and merged

### `fakeRequest({ host, prefix, proto, url })`

Builds a minimal `RequestLike` for unit tests or shared helpers.

```typescript
import { fakeRequest } from '@sebspark/hyper-media'

const req = fakeRequest({
  host: 'api.example.com',
  prefix: '/trading/exchange,/v1',
  proto: 'https',
  url: '/orders?status=active',
})
```

---

## GCP / Proxy Setup

This library is designed for a multi-hop proxy architecture where each layer injects its own path segment via `X-Forwarded-Prefix`:

```
Gateway
  → sets X-Forwarded-Host: api.example.com
  → sets X-Forwarded-Proto: https

Top-level Internal ALB (/trading/exchange)
  → appends X-Forwarded-Prefix: /trading/exchange

Service-level Internal ALB (/v1)
  → appends X-Forwarded-Prefix: /trading/exchange, /v1

Container
  → receives X-Forwarded-Host: api.example.com
  → receives X-Forwarded-Prefix: /trading/exchange, /v1
  → resolveUrl builds: //api.example.com/trading/exchange/v1/...
```

Configure each GCP Internal ALB to inject its segment with `replace: false` so segments accumulate across hops.
