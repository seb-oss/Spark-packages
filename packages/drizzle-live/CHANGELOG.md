# @sebspark/drizzle-live

## 0.1.1

### Patch Changes

- 11ee54e: Update documentation for current behavior and limitations, and align tests
  with those documented claims.

  - Clarify guarantees and current limitations in the pg-live, drizzle-live,
    and redis-live READMEs.
  - Expand and rebase e2e/type tests so they verify the updated documentation
    claims.
  - No runtime implementation or API changes in this release.

- Updated dependencies [11ee54e]
  - @sebspark/pg-live@0.1.1

## 0.1.0

### Minor Changes

- 8e3043d: First release: pg-live for Drizzle. `defineLiveTable(table, { casing })` derives the live table from a Drizzle table, with precise key types; rows have your schema's keys and Drizzle's value mapping, and `writeAndNotify` runs in an ordinary Drizzle transaction.

### Patch Changes

- Updated dependencies [1905321]
  - @sebspark/pg-live@0.1.0
