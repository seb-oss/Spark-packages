# @sebspark/health-check

## 3.1.5

### Patch Changes

- Updated dependencies [4dcf08e]
  - @sebspark/hyper-media@1.0.0

## 3.1.4

### Patch Changes

- 5f67b93: A rejecting or throwing `asyncCall` now fails the check with its error, instead of leaving an unhandled rejection that could end the process.

## 3.1.3

### Patch Changes

- Updated dependencies [b18e171]
  - @sebspark/promise-cache@8.1.13

## 3.1.2

### Patch Changes

- Updated dependencies [7efaf0d]
  - @sebspark/promise-cache@8.1.12

## 3.1.1

### Patch Changes

- 1cd213e: Updated dependencies
- Updated dependencies [1cd213e]
  - @sebspark/hyper-media@0.1.9
  - @sebspark/promise-cache@8.1.11

## 3.1.0

### Minor Changes

- 1b464d1: `liveness()`'s `system` block now reads the container's cgroup limits (v2, with a v1 fallback) for memory and CPU when available, instead of always reporting host/node metrics from `os.*`. This fixes misleading `totalmem`/`freemem`/`memUsedRatio`/`cpus.count` values in containerized environments (e.g. Kubernetes) where the container's resource allocation is smaller than the node's.

  - Added `system.resourceSource: 'cgroup' | 'host'` so consumers know which source the figures come from.
  - `system.uptime` and `system.loadavg` are now only present when `resourceSource` is `'host'` — they have no meaningful cgroup equivalent and the node's load/uptime is not representative of this container. `process.uptime` (unaffected) remains the accurate uptime for this process.
  - `system.cpus.count` can now be fractional (e.g. `0.5`) when `resourceSource` is `'cgroup'`, reflecting the container's actual vCPU allotment rather than the host's physical core count.
  - Falls back to the previous `os.*`-based host behavior when no cgroup limits are found.

## 3.0.15

### Patch Changes

- 176ea40: - Polled and async dependency checks now always report `freshness`. Before the first result it is `{ lastChecked: null, lastSuccess: null }`. Previously the field was missing, even though both the `DependencyCheck` type and the OpenAPI schema mark it as required. `Freshness.lastChecked` is now typed `string | null`, and the README schema is updated to match.
  - A failed check no longer mutates the `freshness` object of a result that was already returned.
  - When a dependency throws a non-`Error` value, the error is now reported with its message (for example `'connection refused'`) instead of `message: undefined`.
  - Internal type assertions were removed.
- Updated dependencies [176ea40]
- Updated dependencies [176ea40]
  - @sebspark/hyper-media@0.1.8
  - @sebspark/promise-cache@8.1.10

## 3.0.14

### Patch Changes

- Updated dependencies [7db408f]
  - @sebspark/promise-cache@8.1.9

## 3.0.13

### Patch Changes

- ad1e80f: Updated dependencies
- Updated dependencies [ad1e80f]
  - @sebspark/hyper-media@0.1.7
  - @sebspark/promise-cache@8.1.8

## 3.0.12

### Patch Changes

- 9f44fbd: Updated dependencies
- Updated dependencies [9f44fbd]
  - @sebspark/hyper-media@0.1.6
  - @sebspark/promise-cache@8.1.7

## 3.0.11

### Patch Changes

- 66ac832: * Upgraded to TypeScript 7
  - Replaced tsup with tsdown for package builds
  - Fixed cli-tester stdout parsing, resolving flaky e2e tests across the repo
  - Patched vulnerable transitive dependencies (uuid, socket.io-parser, and others)
- Updated dependencies [66ac832]
  - @sebspark/hyper-media@0.1.5
  - @sebspark/promise-cache@8.1.6

## 3.0.10

### Patch Changes

- eefb531: Updated dependencies
- Updated dependencies [eefb531]
  - @sebspark/promise-cache@8.1.5

## 3.0.9

### Patch Changes

- 5e9fc45: Bump dependencies. Security fixes:

  - **form-data** 2.5.6 / 4.0.6 — CRLF injection via unescaped multipart field names and filenames (High)
  - **vite** 8.1.2 — `server.fs.deny` bypass on Windows alternate paths; NTLMv2 hash disclosure via launch-editor (High/Moderate)
  - **ws** 8.21.0 — Memory exhaustion DoS from tiny fragments; uninitialized memory disclosure (High/Moderate)
  - **undici** 8.5.0 — Multiple DoS and information disclosure CVEs (High/Moderate/Low)
  - **tar** 7.5.19 — PAX size override causes tar parser differential / file smuggling (Moderate)
  - **qs** 6.15.3 — DoS via `qs.stringify` crash on null/undefined entries (Moderate)
  - **@opentelemetry/core** 2.8.0 — Unbounded memory allocation in W3C Baggage propagation (Moderate)
  - **@babel/core** 7.29.7 — Arbitrary file read via sourceMappingURL comment (Low)
  - **protobufjs** 8.6.5

  Other dependency updates:

  - `@google-cloud/spanner` 8.8.0
  - `@testcontainers/*` 12.0.4
  - `google-auth-library` 10.9.0
  - `mockserver-client` 7.3.0
  - `nock` 14.0.16
  - `prettier` 3.9.4
  - `redis` 6.1.0
  - `webpack` 5.108.3 / `webpack-cli` 7.1.0

- Updated dependencies [5e9fc45]
  - @sebspark/promise-cache@8.1.4

## 3.0.8

### Patch Changes

- e0eda57: Updated dependencies
- Updated dependencies [e0eda57]
  - @sebspark/promise-cache@8.1.3

## 3.0.7

### Patch Changes

- 26d55f0: Fix `@sebspark/memredis` so Redis clients are assignable to `IPersistor` by widening the pub/sub subscription return types to accept both MemRedis and node-redis implementations.

  Also update supporting dependencies across the affected packages.

- Updated dependencies [26d55f0]
  - @sebspark/promise-cache@8.1.2

## 3.0.6

### Patch Changes

- a6c27f3: Updated dependencies
- Updated dependencies [a6c27f3]
  - @sebspark/promise-cache@8.1.1

## 3.0.5

### Patch Changes

- Updated dependencies [0fad123]
  - @sebspark/promise-cache@8.1.0

## 3.0.4

### Patch Changes

- 97fe7da: Updated dependencies
  - @sebspark/promise-cache@8.0.2

## 3.0.3

### Patch Changes

- Updated dependencies [494f9b3]
  - @sebspark/promise-cache@8.0.1

## 3.0.2

### Patch Changes

- 264e665: Upgrade `redis` to v6 in `@sebspark/promise-cache` and bump minor dependencies across the workspace.

  **Breaking change (`@sebspark/promise-cache`):**
  `redis` upgraded from `5.12.1` → `6.0.0`. Redis v6 contains breaking changes in its API — see the [redis v6 migration guide](https://github.com/redis/node-redis/blob/master/docs/v4-to-v6.md) if your code uses the client directly.

  **Dependency updates across packages:**
  - `testcontainers` / `@testcontainers/*`: `12.0.0` → `12.0.1` (health-check, opensearch, opentelemetry-instrumentation-opensearch, otel, promise-cache, socket.io-gcp-pubsub-emitter, spanner-migrate, test-iap)
  - `redis`: `5.12.1` → `6.0.0` (otel, promise-cache)
  - `tsdown`: `0.22.0` → `0.22.1` (tsconfig)
  - `turbo` / `@turbo/gen`: `2.9.15` → `2.9.16`
  - `webpack-cli`: `7.0.2` → `7.0.3` (avsc-isometric)

  **Test fix (`@sebspark/promise-cache`):**
  Pinned Redis container image tag to `redis:8.8-alpine` (was `redis:8-alpine`) to prevent floating-tag drift in e2e tests.

- Updated dependencies [264e665]
  - @sebspark/promise-cache@8.0.0

## 3.0.1

### Patch Changes

- 242eb33: This release primarily updates dependencies across the listed packages, including:
  - Testcontainers v12 upgrades in packages that run integration/e2e tests.
  - Vitest/Biome/Turbo and related tooling updates.
  - Runtime dependency updates such as `date-fns`, `@inquirer/*`, `socket.io-adapter`, and `ws`.

  It also includes two targeted fixes:
  - `@sebspark/opensearch`: fixed TypeScript compatibility so strict `SearchRequest<T>` / `SearchRequestBody<T>` can be assigned to OpenSearch API request types, and added a compile-time compatibility test.
  - `@sebspark/health-check`: updated the e2e readiness payload assertions and type-only import usage to match current runtime output and TypeScript expectations.

- Updated dependencies [242eb33]
  - @sebspark/promise-cache@7.0.4

## 3.0.0

### Major Changes

- 48ffa3b: **Breaking:** The `System` and `Process` types returned by the `/health/live` endpoint no longer include fingerprinting fields that could be exploited by an attacker.

  Removed from `system`: `hostname`, `platform`, `release`, `arch`, `cpus.model`, `cpus.speedMHz`.

  Removed from `process`: `pid`, `node`.

  These fields were accessible without authentication and disclosed OS version, kernel release, CPU model, Node.js version, and process ID — all useful for targeted exploitation. The endpoint now only exposes load metrics: `uptime`, `loadavg`, `totalmem`, `freemem`, `memUsedRatio`, `cpus.count`, `process.uptime`, and `process.memory`.

## 2.3.12

### Patch Changes

- c5e9c99: Resolve protobufjs CVE by pinning to `8.3.0` across all affected packages via root resolutions. Upgraded OpenTelemetry packages to `0.218.0` (which also eliminates the previous hardpin on `protobufjs@8.0.1`), `axios` to `1.16.1`, `ws` to `8.20.1`, `qs` to `6.15.2`, and `@opentelemetry/semantic-conventions` to `1.41.1`.
- Updated dependencies [c5e9c99]
  - @sebspark/promise-cache@7.0.3

## 2.3.11

### Patch Changes

- @sebspark/promise-cache@7.0.2

## 2.3.10

### Patch Changes

- @sebspark/promise-cache@7.0.1

## 2.3.9

### Patch Changes

- Updated dependencies [55e3708]
  - @sebspark/promise-cache@7.0.0

## 2.3.8

### Patch Changes

- Updated dependencies [5ed6ece]
  - @sebspark/promise-cache@6.6.0

## 2.3.7

### Patch Changes

- Updated dependencies [2cff3d4]
  - @sebspark/promise-cache@6.5.0

## 2.3.6

### Patch Changes

- @sebspark/promise-cache@6.4.29

## 2.3.5

### Patch Changes

- 7d8cc98: Dependabot dependency updates
- Updated dependencies [7d8cc98]
  - @sebspark/hyper-media@0.1.4
  - @sebspark/promise-cache@6.4.28

## 2.3.4

### Patch Changes

- @sebspark/promise-cache@6.4.27

## 2.3.3

### Patch Changes

- Updated dependencies [764bac9]
  - @sebspark/promise-cache@6.4.26

## 2.3.2

### Patch Changes

- e9a7a28: Updated dependencies
  - @sebspark/promise-cache@6.4.25

## 2.3.1

### Patch Changes

- @sebspark/promise-cache@6.4.24

## 2.3.0

### Minor Changes

- 6399280: Health check now has ddos protection. Type fix in promise-cache.

### Patch Changes

- Updated dependencies [6399280]
  - @sebspark/promise-cache@6.4.23

## 2.2.4

### Patch Changes

- 4e12590: Updated dependencies

## 2.2.3

### Patch Changes

- 6db0b94: fix: do not count degraded as failing for critical dependencies

## 2.2.2

### Patch Changes

- 574264d: Updated dependencies

## 2.2.1

### Patch Changes

- acb0290: Changed import to type

## 2.2.0

### Minor Changes

- 6d72f97: Dependency monitors can now report status details

## 2.1.1

### Patch Changes

- 736a0b3: No bundling of packages in packages
- Updated dependencies [736a0b3]
  - @sebspark/hyper-media@0.1.3

## 2.1.0

### Minor Changes

- 903a0fb: chore: /ready should not return 200 if not ready

## 2.0.3

### Patch Changes

- 112a381: Updated dependencies

## 2.0.2

### Patch Changes

- Updated dependencies [695837c]
  - @sebspark/hyper-media@0.1.2

## 2.0.1

### Patch Changes

- aaa50ea: Healthcheck now uses Hypermedia. Hypermedia got better jsdocs.
- Updated dependencies [aaa50ea]
  - @sebspark/hyper-media@0.1.1

## 2.0.0

### Major Changes

- 6037a11: Links changed to entities with hypermedia links

## 1.0.14

### Patch Changes

- 35ec1a0: Updated dependencies

## 1.0.13

### Patch Changes

- c8dcadb: Updated dependencies

## 1.0.12

### Patch Changes

- 11a11ce: Updated dependencies

## 1.0.10

### Patch Changes

- 48ab717: Updated dependencies

## 1.0.9

### Patch Changes

- 87c769d: Updated dependencies

## 1.0.8

### Patch Changes

- e0cb5ee: Updated build from tsup to tsdown

## 1.0.7

### Patch Changes

- 8626deb: Updated vulnerable, transitive jws dependency

## 1.0.6

### Patch Changes

- 7df8217: Updated dependencies

## 1.0.5

### Patch Changes

- ef9ccdc: Updated to latest express version

## 1.0.4

### Patch Changes

- 5bf3ac7: chore: update dependencies for express-serve-static-core

## 1.0.3

### Patch Changes

- 4b210c2: Standardized on a common build script

## 1.0.2

### Patch Changes

- 7e5c2e9: Switched to new tsconfig with moduleResolution=bundler

## 1.0.1

### Patch Changes

- 512cdc5: DependencyMonitor is now exposed

## 1.0.0

### Major Changes

- 0864ec2: Minimum node version 22

## 0.1.4

### Patch Changes

- 3a40e49: Cleaned up dependencies

## 0.1.3

### Patch Changes

- 604c94a: Updated dependencies

## 0.1.2

### Patch Changes

- 29b9b20: Updated dependencies

## 0.1.1

### Patch Changes

- 5c6e183: Updated dependencies

## 0.1.0

### Minor Changes

- d6970ac: A health check handler for your API
