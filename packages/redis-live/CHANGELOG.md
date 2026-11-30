# @sebspark/redis-live

## 0.1.1

### Patch Changes

- 11ee54e: Update documentation for current behavior and limitations, and align tests
  with those documented claims.

  - Clarify guarantees and current limitations in the pg-live, drizzle-live,
    and redis-live READMEs.
  - Expand and rebase e2e/type tests so they verify the updated documentation
    claims.
  - No runtime implementation or API changes in this release.

## 0.1.0

### Minor Changes

- 4d6c8fa: First release: a local, in-memory map in every process, backed by Redis and eventually consistent through publish/subscribe. `get` and `has` are synchronous; `set` and `del` change memory at once and write to Redis in the background. Supports expiration, and emits `add`, `update`, `delete`, `expired`, `change` and `error` events.
