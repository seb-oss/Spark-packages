# @sebspark/pg-live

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

- 1905321: First release: keep every row of a Postgres table in memory in each process, updated through LISTEN/NOTIFY. `writeAndNotify` writes and notifies in one transaction; `live()` hydrates once and applies each change, with `add`, `update`, `delete`, `change` and `error` events.
