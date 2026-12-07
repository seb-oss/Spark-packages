# @sebspark/retry

## 1.0.23

### Patch Changes

- 1291c1f: Maintenance updates for build/tooling consistency:
  
  - update `@sebspark/openapi-typegen` to `prettier@3.10.2`
  - set `type: "module"` for `@sebspark/retry` and `@sebspark/avsc-ts`
  - align tsdown configs to avoid legacy CJS warning noise in `@sebspark/retry` and `@sebspark/avsc-ts`
  - fix `@sebspark/trading-hours` tsdown config export
  - update `@sebspark/tsconfig` shared tsdown config logger handling for clean maintenance output

## 1.0.22

### Patch Changes

- 1cd213e: Updated dependencies

## 1.0.21

### Patch Changes

- 176ea40: Replace type assertions with type guards or stricter typing, and mark the assertions that remain at trust boundaries. Behaviour is unchanged.

## 1.0.20

### Patch Changes

- 9f44fbd: Updated dependencies

## 1.0.19

### Patch Changes

- 66ac832: * Upgraded to TypeScript 7
  - Replaced tsup with tsdown for package builds
  - Fixed cli-tester stdout parsing, resolving flaky e2e tests across the repo
  - Patched vulnerable transitive dependencies (uuid, socket.io-parser, and others)

## 1.0.18

### Patch Changes

- eefb531: Updated dependencies

## 1.0.17

### Patch Changes

- 612a407: Implement maxDelay option

## 1.0.16

### Patch Changes

- e0eda57: Updated dependencies

## 1.0.15

### Patch Changes

- 97fe7da: Updated dependencies

## 1.0.14

### Patch Changes

- c5e9c99: Resolve protobufjs CVE by pinning to `8.3.0` across all affected packages via root resolutions. Upgraded OpenTelemetry packages to `0.218.0` (which also eliminates the previous hardpin on `protobufjs@8.0.1`), `axios` to `1.16.1`, `ws` to `8.20.1`, `qs` to `6.15.2`, and `@opentelemetry/semantic-conventions` to `1.41.1`.

## 1.0.13

### Patch Changes

- 7d8cc98: Dependabot dependency updates

## 1.0.12

### Patch Changes

- 8a120f6: Updated dependencies for all and docs for emulator

## 1.0.11

### Patch Changes

- e9a7a28: Updated dependencies

## 1.0.10

### Patch Changes

- 4124516: Updated dependencies
- 4e12590: Updated dependencies

## 1.0.9

### Patch Changes

- 91aed80: Updated dependencies

## 1.0.8

### Patch Changes

- 736a0b3: No bundling of packages in packages

## 1.0.7

### Patch Changes

- 063d384: Updated dependencies

## 1.0.6

### Patch Changes

- 11a11ce: Updated dependencies

## 1.0.4

### Patch Changes

- c7886fc: retry should still support cjs

## 1.0.3

### Patch Changes

- e0cb5ee: Updated build from tsup to tsdown

## 1.0.2

### Patch Changes

- cacbaf5: chore: upgrade dependencies

## 1.0.1

### Patch Changes

- 7e5c2e9: Switched to new tsconfig with moduleResolution=bundler

## 1.0.0

### Major Changes

- 0864ec2: Minimum node version 22

## 0.1.2

### Patch Changes

- 3a40e49: Cleaned up dependencies

## 0.1.1

### Patch Changes

- 93a37b3: Patch dependencies

## 0.1.0

### Minor Changes

- fc423aa: Split retry into a separate package
