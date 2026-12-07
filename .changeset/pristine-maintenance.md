---
'@sebspark/avsc-ts': patch
'@sebspark/openapi-typegen': patch
'@sebspark/retry': patch
'@sebspark/trading-hours': patch
'@sebspark/tsconfig': patch
---

Maintenance updates for build/tooling consistency:

- update `@sebspark/openapi-typegen` to `prettier@3.10.2`
- set `type: "module"` for `@sebspark/retry` and `@sebspark/avsc-ts`
- align tsdown configs to avoid legacy CJS warning noise in `@sebspark/retry` and `@sebspark/avsc-ts`
- fix `@sebspark/trading-hours` tsdown config export
- update `@sebspark/tsconfig` shared tsdown config logger handling for clean maintenance output
