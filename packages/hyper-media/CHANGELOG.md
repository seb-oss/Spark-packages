# @sebspark/hyper-media

## 1.0.0

### Major Changes

- 4dcf08e: **Breaking:** list envelopes now use `meta` instead of `_meta`.
  
  We decided to move query parameter names to camelCase consistently across the package. Pagination query params now use `pageSize` (no `page_size` support), and cursor query params now use `nextCursor` / `prevCursor` (instead of `next_cursor` / `prev_cursor`).
  
  Added `linkTo`, `resolveLinks`, `toPageLinks`, `publicOrigin`, and `fakeRequest`.
  
  `resolveUrl`, `toEntity`, `toPageListEntity`, and `toCursorListEntity` now accept `RequestLike` (`Pick<Request, 'get' | 'originalUrl'>`) and throw `hyper-media: request is required` when `req` is missing. `resolveUrl` now supports `{ useForwardedProto: true }` to emit scheme URLs from `X-Forwarded-Proto` (default remains protocol-relative).
  
  `Entity` and `toEntity` now support typed link keys (for example `Entity<Order, 'cancel' | 'replace'>`). Also documented that `toEntity` lets callers override `self`.

## 0.1.9

### Patch Changes

- 1cd213e: Updated dependencies

## 0.1.8

### Patch Changes

- 176ea40: `toCursorListEntity` no longer uses type assertions to build its links. Its behaviour is unchanged.

## 0.1.7

### Patch Changes

- ad1e80f: Updated dependencies

## 0.1.6

### Patch Changes

- 9f44fbd: Updated dependencies

## 0.1.5

### Patch Changes

- 66ac832: * Upgraded to TypeScript 7
  - Replaced tsup with tsdown for package builds
  - Fixed cli-tester stdout parsing, resolving flaky e2e tests across the repo
  - Patched vulnerable transitive dependencies (uuid, socket.io-parser, and others)

## 0.1.4

### Patch Changes

- 7d8cc98: Dependabot dependency updates

## 0.1.3

### Patch Changes

- 736a0b3: No bundling of packages in packages

## 0.1.2

### Patch Changes

- 695837c: Overrideable self link

## 0.1.1

### Patch Changes

- aaa50ea: Healthcheck now uses Hypermedia. Hypermedia got better jsdocs.

## 0.1.0

### Minor Changes

- 2c30ad5: First release
