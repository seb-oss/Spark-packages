---
"@sebspark/hyper-media": major
---

**Breaking:** list envelopes now use `meta` instead of `_meta`.

We decided to move query parameter names to camelCase consistently across the package. Pagination query params now use `pageSize` (no `page_size` support), and cursor query params now use `nextCursor` / `prevCursor` (instead of `next_cursor` / `prev_cursor`).

Added `linkTo`, `resolveLinks`, `toPageLinks`, `publicOrigin`, and `fakeRequest`.

`resolveUrl`, `toEntity`, `toPageListEntity`, and `toCursorListEntity` now accept `RequestLike` (`Pick<Request, 'get' | 'originalUrl'>`) and throw `hyper-media: request is required` when `req` is missing. `resolveUrl` now supports `{ useForwardedProto: true }` to emit scheme URLs from `X-Forwarded-Proto` (default remains protocol-relative).

`Entity` and `toEntity` now support typed link keys (for example `Entity<Order, 'cancel' | 'replace'>`). Also documented that `toEntity` lets callers override `self`.
