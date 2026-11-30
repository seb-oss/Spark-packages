# @sebspark/expect-eventually

## 0.1.18

### Patch Changes

- 53fc5e0: chore(deps): bump vitest from 5.1.1 to 5.1.2
- bd7d12b: chore(deps): bump @vitest/expect from 5.1.1 to 5.1.2

## 0.1.17

### Patch Changes

- d96c196: chore(deps): bump vitest from 5.1.0 to 5.1.1

## 0.1.16

### Patch Changes

- 80aa73d: chore(deps): bump @vitest/expect from 5.1.0 to 5.1.1

## 0.1.15

### Patch Changes

- 1cd213e: Updated dependencies

## 0.1.14

### Patch Changes

- 0cc1ee7: chore(deps): bump vitest from 5.0.5 to 5.1.0

## 0.1.13

### Patch Changes

- bbf8644: chore(deps): bump @vitest/expect from 5.0.5 to 5.1.0

## 0.1.12

### Patch Changes

- 176ea40: `.eventually()` now extends vitest 5's `Matchers<R, T>`. The old `Assertion<T = any>` augmentation was written for vitest 4 and caused TS2428 ("All declarations of 'Assertion' must have identical type parameters") in projects without `skipLibCheck`. The runtime walks the assertion chain without type assertions, and its behaviour is unchanged.

## 0.1.11

### Patch Changes

- ad1e80f: Updated dependencies

## 0.1.10

### Patch Changes

- 9f44fbd: Updated dependencies

## 0.1.9

### Patch Changes

- 66ac832: * Upgraded to TypeScript 7
  - Replaced tsup with tsdown for package builds
  - Fixed cli-tester stdout parsing, resolving flaky e2e tests across the repo
  - Patched vulnerable transitive dependencies (uuid, socket.io-parser, and others)

## 0.1.8

### Patch Changes

- eefb531: Updated dependencies

## 0.1.7

### Patch Changes

- e0eda57: Updated dependencies

## 0.1.6

### Patch Changes

- 494f9b3: Updated dependencies

## 0.1.5

### Patch Changes

- 242eb33: This release primarily updates dependencies across the listed packages, including:
  - Testcontainers v12 upgrades in packages that run integration/e2e tests.
  - Vitest/Biome/Turbo and related tooling updates.
  - Runtime dependency updates such as `date-fns`, `@inquirer/*`, `socket.io-adapter`, and `ws`.

  It also includes two targeted fixes:
  - `@sebspark/opensearch`: fixed TypeScript compatibility so strict `SearchRequest<T>` / `SearchRequestBody<T>` can be assigned to OpenSearch API request types, and added a compile-time compatibility test.
  - `@sebspark/health-check`: updated the e2e readiness payload assertions and type-only import usage to match current runtime output and TypeScript expectations.

## 0.1.4

### Patch Changes

- 41bb8f2: ### `@sebspark/openapi-core`

  `fromAxiosError` no longer references the `AxiosError` type in its signature. It now accepts `unknown` and uses a local duck-typed interface to extract the relevant fields. This removes the `axios` import from the published `dist/index.d.mts`, preventing downstream bundlers (rolldown/tsdown) from treating `AxiosError` as a missing value export.

  ### `@sebspark/tsconfig`

  Added `verbatimModuleSyntax: true` to `base.json`. All packages in the monorepo now emit `import type` modifiers correctly and TypeScript enforces type-only imports at typecheck time.

  ### `@sebspark/openapi-client`

  Updated `fromAxiosError` call site to pass `error` directly as `unknown` instead of casting to `AxiosError`.

  ### Other packages

  Dependency updates.

## 0.1.3

### Patch Changes

- 7d8cc98: Dependabot dependency updates

## 0.1.2

### Patch Changes

- e9a7a28: Updated dependencies

## 0.1.1

### Patch Changes

- 4e12590: Updated dependencies

## 0.1.0

### Minor Changes

- aff5f58: First release
