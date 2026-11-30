---
'@sebspark/pg-live': patch
'@sebspark/drizzle-live': patch
'@sebspark/redis-live': patch
---

Update documentation for current behavior and limitations, and align tests
with those documented claims.

- Clarify guarantees and current limitations in the pg-live, drizzle-live,
  and redis-live READMEs.
- Expand and rebase e2e/type tests so they verify the updated documentation
  claims.
- No runtime implementation or API changes in this release.
