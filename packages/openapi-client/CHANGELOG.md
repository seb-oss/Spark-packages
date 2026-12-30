# @sebspark/openapi-client

## 4.2.42

### Patch Changes

- Updated dependencies [e434616]
  - @sebspark/otel@5.1.5

## 4.2.41

### Patch Changes

- 635bf80: chore(deps): bump axios from 1.22.0 to 1.23.0
- Updated dependencies [635bf80]
  - @sebspark/openapi-core@4.1.31

## 4.2.40

### Patch Changes

- Updated dependencies [91f73c8]
- Updated dependencies [ce30ee2]
- Updated dependencies [a743936]
- Updated dependencies [3545dfb]
- Updated dependencies [5da4ae6]
- Updated dependencies [7488efe]
- Updated dependencies [1a18793]
- Updated dependencies [4269073]
- Updated dependencies [f6bc9a4]
- Updated dependencies [9d95e3e]
- Updated dependencies [ead6865]
- Updated dependencies [f19bb51]
- Updated dependencies [9c34250]
- Updated dependencies [be2856a]
- Updated dependencies [e334e91]
- Updated dependencies [9e4a2ac]
- Updated dependencies [748b98c]
- Updated dependencies [ed6eb71]
- Updated dependencies [821b305]
- Updated dependencies [2e33e09]
  - @sebspark/otel@5.1.4

## 4.2.39

### Patch Changes

- Updated dependencies [1291c1f]
  - @sebspark/retry@1.0.23
  - @sebspark/openapi-core@4.1.30

## 4.2.38

### Patch Changes

- Updated dependencies [8801835]
- Updated dependencies [735ae1a]
  - @sebspark/otel@5.1.3

## 4.2.37

### Patch Changes

- Updated dependencies [dfeca08]
- Updated dependencies [565bde4]
- Updated dependencies [8671ff1]
- Updated dependencies [e4eeeb5]
- Updated dependencies [54bda0c]
  - @sebspark/otel@5.1.2

## 4.2.36

### Patch Changes

- 2b1fe1e: chore(deps): bump axios from 1.21.1 to 1.22.0
- Updated dependencies [e8610e4]
- Updated dependencies [c26eb4b]
- Updated dependencies [5fcf115]
- Updated dependencies [b35401c]
- Updated dependencies [bdf6631]
- Updated dependencies [c0c82c5]
- Updated dependencies [2b1fe1e]
- Updated dependencies [07a777a]
- Updated dependencies [253e520]
- Updated dependencies [4550509]
- Updated dependencies [129869d]
- Updated dependencies [5170b4f]
- Updated dependencies [cc2cd18]
- Updated dependencies [f8489e6]
- Updated dependencies [cd5ba8f]
  - @sebspark/otel@5.1.1
  - @sebspark/openapi-core@4.1.29

## 4.2.35

### Patch Changes

- Updated dependencies [e3351f3]
  - @sebspark/otel@5.1.0

## 4.2.34

### Patch Changes

- Updated dependencies [0156108]
  - @sebspark/otel@5.0.4

## 4.2.33

### Patch Changes

- Updated dependencies [baf0f8c]
- Updated dependencies [36416fb]
- Updated dependencies [8b708cf]
- Updated dependencies [ecf15eb]
- Updated dependencies [6ce81aa]
- Updated dependencies [0a1a925]
- Updated dependencies [a39499e]
  - @sebspark/otel@5.0.3

## 4.2.32

### Patch Changes

- 1cd213e: Updated dependencies
- Updated dependencies [28f750c]
- Updated dependencies [1cd213e]
  - @sebspark/otel@5.0.2
  - @sebspark/openapi-core@4.1.28
  - @sebspark/retry@1.0.22

## 4.2.31

### Patch Changes

- Updated dependencies [b7c7a3b]
- Updated dependencies [27390d7]
- Updated dependencies [3aaefe6]
- Updated dependencies [b6d33b6]
- Updated dependencies [e305140]
- Updated dependencies [3627902]
- Updated dependencies [37ded25]
- Updated dependencies [e614460]
- Updated dependencies [f85cac1]
- Updated dependencies [987f983]
- Updated dependencies [99a7cb1]
- Updated dependencies [74e1c58]
- Updated dependencies [ce46993]
- Updated dependencies [7fc0fdc]
- Updated dependencies [d69f0f5]
- Updated dependencies [fd87c82]
- Updated dependencies [96c206a]
- Updated dependencies [5b5280c]
- Updated dependencies [b48c10c]
- Updated dependencies [ca332cb]
  - @sebspark/otel@5.0.1

## 4.2.30

### Patch Changes

- Updated dependencies [0e28924]
  - @sebspark/otel@5.0.0

## 4.2.29

### Patch Changes

- Updated dependencies [bb2a3d5]
  - @sebspark/otel@4.3.2

## 4.2.28

### Patch Changes

- Updated dependencies [75d5a5b]
  - @sebspark/otel@4.3.1

## 4.2.27

### Patch Changes

- Updated dependencies [5091491]
  - @sebspark/otel@4.3.0

## 4.2.26

### Patch Changes

- 907ebc8: Use an internal argument type instead of `RequestArgs` from `@sebspark/openapi-core`, which includes Express `Request` again. No behaviour change.
- Updated dependencies [907ebc8]
  - @sebspark/openapi-core@4.1.27

## 4.2.25

### Patch Changes

- 176ea40: - Array request bodies are now sent as JSON arrays. Previously they were merged into an object with index keys (`{ "0": ..., "1": ... }`).
  - Non-`Error` values thrown by `authorizationTokenGenerator`, `authorizationTokenRefresh` or the GraphQL health check are now logged as `Error`s, so their message is kept.
  - `axios-auth-refresh` is imported through its named export instead of a default-export interop workaround.
  - Internal type assertions were removed.
- Updated dependencies [176ea40]
- Updated dependencies [176ea40]
- Updated dependencies [176ea40]
- Updated dependencies [176ea40]
  - @sebspark/retry@1.0.21
  - @sebspark/openapi-core@4.1.26
  - @sebspark/otel@4.2.2

## 4.2.24

### Patch Changes

- Updated dependencies [7db408f]
  - @sebspark/otel@4.2.1

## 4.2.23

### Patch Changes

- 10aba82: chore(deps): bump axios from 1.20.0 to 1.21.0
- Updated dependencies [10aba82]
  - @sebspark/openapi-core@4.1.25

## 4.2.22

### Patch Changes

- Updated dependencies [ad1e80f]
- Updated dependencies [ad1e80f]
  - @sebspark/otel@4.2.0
  - @sebspark/openapi-core@4.1.24

## 4.2.21

### Patch Changes

- 9f44fbd: Updated dependencies
- Updated dependencies [9f44fbd]
  - @sebspark/openapi-core@4.1.23
  - @sebspark/otel@4.1.17
  - @sebspark/retry@1.0.20

## 4.2.20

### Patch Changes

- 66ac832: * Upgraded to TypeScript 7
  - Replaced tsup with tsdown for package builds
  - Fixed cli-tester stdout parsing, resolving flaky e2e tests across the repo
  - Patched vulnerable transitive dependencies (uuid, socket.io-parser, and others)
- Updated dependencies [66ac832]
  - @sebspark/openapi-core@4.1.22
  - @sebspark/otel@4.1.16
  - @sebspark/retry@1.0.19

## 4.2.19

### Patch Changes

- eefb531: Updated dependencies
- Updated dependencies [eefb531]
  - @sebspark/openapi-core@4.1.21
  - @sebspark/retry@1.0.18
  - @sebspark/otel@4.1.15

## 4.2.18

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
  - @sebspark/otel@4.1.14

## 4.2.17

### Patch Changes

- 1326198: Timeout is now forwarded to axios, making it usable.
- Updated dependencies [612a407]
  - @sebspark/retry@1.0.17
  - @sebspark/openapi-core@4.1.20

## 4.2.16

### Patch Changes

- 3111112: Openapi client args are now PartiallySerialized

  Also: dependency updates

## 4.2.15

### Patch Changes

- e0eda57: Updated dependencies
- Updated dependencies [e0eda57]
  - @sebspark/openapi-core@4.1.19
  - @sebspark/retry@1.0.16
  - @sebspark/otel@4.1.13

## 4.2.14

### Patch Changes

- Updated dependencies [26d55f0]
  - @sebspark/otel@4.1.12

## 4.2.13

### Patch Changes

- Updated dependencies [a6c27f3]
  - @sebspark/otel@4.1.11

## 4.2.12

### Patch Changes

- 97fe7da: Updated dependencies
- Updated dependencies [97fe7da]
  - @sebspark/openapi-core@4.1.18
  - @sebspark/retry@1.0.15
  - @sebspark/otel@4.1.10

## 4.2.11

### Patch Changes

- Updated dependencies [264e665]
  - @sebspark/otel@4.1.9

## 4.2.10

### Patch Changes

- Updated dependencies [242eb33]
  - @sebspark/otel@4.1.8

## 4.2.9

### Patch Changes

- c5e9c99: Resolve protobufjs CVE by pinning to `8.3.0` across all affected packages via root resolutions. Upgraded OpenTelemetry packages to `0.218.0` (which also eliminates the previous hardpin on `protobufjs@8.0.1`), `axios` to `1.16.1`, `ws` to `8.20.1`, `qs` to `6.15.2`, and `@opentelemetry/semantic-conventions` to `1.41.1`.
- Updated dependencies [c5e9c99]
  - @sebspark/openapi-core@4.1.17
  - @sebspark/retry@1.0.14
  - @sebspark/otel@4.1.7

## 4.2.8

### Patch Changes

- 41bb8f2: ### `@sebspark/openapi-core`

  `fromAxiosError` no longer references the `AxiosError` type in its signature. It now accepts `unknown` and uses a local duck-typed interface to extract the relevant fields. This removes the `axios` import from the published `dist/index.d.mts`, preventing downstream bundlers (rolldown/tsdown) from treating `AxiosError` as a missing value export.

  ### `@sebspark/tsconfig`

  Added `verbatimModuleSyntax: true` to `base.json`. All packages in the monorepo now emit `import type` modifiers correctly and TypeScript enforces type-only imports at typecheck time.

  ### `@sebspark/openapi-client`

  Updated `fromAxiosError` call site to pass `error` directly as `unknown` instead of casting to `AxiosError`.

  ### Other packages

  Dependency updates.

- Updated dependencies [41bb8f2]
  - @sebspark/openapi-core@4.1.16
  - @sebspark/otel@4.1.6

## 4.2.7

### Patch Changes

- b617c77: Remove debug logs

## 4.2.6

### Patch Changes

- Updated dependencies [a62ddaa]
  - @sebspark/otel@4.1.5

## 4.2.5

### Patch Changes

- Updated dependencies [cf4ca8e]
  - @sebspark/otel@4.1.4

## 4.2.4

### Patch Changes

- 7d8cc98: Dependabot dependency updates
- Updated dependencies [7d8cc98]
  - @sebspark/openapi-core@4.1.15
  - @sebspark/otel@4.1.3
  - @sebspark/retry@1.0.13

## 4.2.3

### Patch Changes

- 8a120f6: Updated dependencies for all and docs for emulator
- Updated dependencies [8a120f6]
  - @sebspark/openapi-core@4.1.14
  - @sebspark/retry@1.0.12
  - @sebspark/otel@4.1.2

## 4.2.2

### Patch Changes

- Updated dependencies [764bac9]
  - @sebspark/openapi-core@4.1.13

## 4.2.1

### Patch Changes

- Updated dependencies [e732b02]
  - @sebspark/openapi-core@4.1.12

## 4.2.0

### Minor Changes

- 35d5f20: Express Request properties are now reachable

## 4.1.35

### Patch Changes

- e9a7a28: Updated dependencies
- Updated dependencies [e9a7a28]
  - @sebspark/openapi-core@4.1.11
  - @sebspark/retry@1.0.11
  - @sebspark/otel@4.1.1

## 4.1.34

### Patch Changes

- Updated dependencies [7494311]
  - @sebspark/otel@4.1.0

## 4.1.33

### Patch Changes

- 4124516: Updated dependencies
- 4e12590: Updated dependencies
- Updated dependencies [4124516]
- Updated dependencies [4e12590]
  - @sebspark/openapi-core@4.1.10
  - @sebspark/retry@1.0.10
  - @sebspark/otel@4.0.1

## 4.1.32

### Patch Changes

- Updated dependencies [4468501]
  - @sebspark/openapi-core@4.1.9

## 4.1.31

### Patch Changes

- Updated dependencies [f07a679]
  - @sebspark/otel@4.0.0

## 4.1.30

### Patch Changes

- Updated dependencies [aff5f58]
  - @sebspark/openapi-core@4.1.8
  - @sebspark/otel@3.0.4

## 4.1.29

### Patch Changes

- Updated dependencies [e734e5a]
  - @sebspark/openapi-core@4.1.7

## 4.1.28

### Patch Changes

- Updated dependencies [50aa72a]
  - @sebspark/openapi-core@4.1.6

## 4.1.27

### Patch Changes

- Updated dependencies [ae4b9bf]
  - @sebspark/otel@3.0.3

## 4.1.26

### Patch Changes

- @sebspark/otel@3.0.2

## 4.1.25

### Patch Changes

- Updated dependencies [22bde73]
  - @sebspark/otel@3.0.1

## 4.1.24

### Patch Changes

- 91aed80: Updated dependencies
- Updated dependencies [91aed80]
- Updated dependencies [91aed80]
  - @sebspark/otel@3.0.0
  - @sebspark/openapi-core@4.1.5
  - @sebspark/retry@1.0.9

## 4.1.23

### Patch Changes

- @sebspark/otel@2.2.3

## 4.1.22

### Patch Changes

- @sebspark/otel@2.2.2

## 4.1.21

### Patch Changes

- @sebspark/otel@2.2.1

## 4.1.20

### Patch Changes

- Updated dependencies [3d2415a]
  - @sebspark/otel@2.2.0

## 4.1.19

### Patch Changes

- 67871de: Otel now warns on stdout. Also dependency updates.
- Updated dependencies [67871de]
  - @sebspark/otel@2.1.8

## 4.1.18

### Patch Changes

- 736a0b3: No bundling of packages in packages
- Updated dependencies [736a0b3]
  - @sebspark/openapi-core@4.1.4
  - @sebspark/otel@2.1.7
  - @sebspark/retry@1.0.8

## 4.1.17

### Patch Changes

- Updated dependencies [5e9294e]
  - @sebspark/otel@2.1.6

## 4.1.16

### Patch Changes

- Updated dependencies [23be838]
  - @sebspark/otel@2.1.5

## 4.1.15

### Patch Changes

- Updated dependencies [6cf0475]
  - @sebspark/otel@2.1.4

## 4.1.14

### Patch Changes

- Updated dependencies [8cd0201]
  - @sebspark/otel@2.1.3

## 4.1.13

### Patch Changes

- Updated dependencies [1c13543]
  - @sebspark/otel@2.1.2

## 4.1.12

### Patch Changes

- Updated dependencies [1485c2d]
  - @sebspark/otel@2.1.1

## 4.1.11

### Patch Changes

- Updated dependencies [c60b7a4]
  - @sebspark/otel@2.1.0

## 4.1.10

### Patch Changes

- Updated dependencies [ed8453b]
  - @sebspark/openapi-core@4.1.3

## 4.1.9

### Patch Changes

- 2241dc7: Updated dependencies
- Updated dependencies [2241dc7]
  - @sebspark/openapi-core@4.1.2
  - @sebspark/otel@2.0.14

## 4.1.8

### Patch Changes

- 063d384: Updated dependencies
- Updated dependencies [063d384]
  - @sebspark/openapi-core@4.1.1
  - @sebspark/retry@1.0.7

## 4.1.7

### Patch Changes

- Updated dependencies [80e6230]
  - @sebspark/otel@2.0.13

## 4.1.6

### Patch Changes

- Updated dependencies [d164617]
  - @sebspark/openapi-core@4.1.0

## 4.1.5

### Patch Changes

- Updated dependencies [043373c]
  - @sebspark/openapi-core@4.0.14

## 4.1.4

### Patch Changes

- c8dcadb: Updated dependencies
- Updated dependencies [c8dcadb]
  - @sebspark/otel@2.0.12

## 4.1.3

### Patch Changes

- 11a11ce: Updated dependencies
- Updated dependencies [11a11ce]
  - @sebspark/openapi-core@4.0.13
  - @sebspark/retry@1.0.6
  - @sebspark/otel@2.0.11

## 4.1.1

### Patch Changes

- 48ab717: Updated dependencies
- Updated dependencies [48ab717]
  - @sebspark/openapi-core@4.0.11
  - @sebspark/otel@2.0.9

## 4.1.0

### Minor Changes

- b877b56: Removes Token Generator from the graphql client

## 4.0.13

### Patch Changes

- cc28876: Updated dependencies
- Updated dependencies [cc28876]
  - @sebspark/openapi-core@4.0.10

## 4.0.12

### Patch Changes

- 7df8217: Updated dependencies
- Updated dependencies [7df8217]
  - @sebspark/otel@2.0.6

## 4.0.11

### Patch Changes

- e4a6f7d: fix: do not log headers

## 4.0.10

### Patch Changes

- 71297be: fix: do not log full requests

## 4.0.9

### Patch Changes

- ef9ccdc: Updated to latest express version

## 4.0.8

### Patch Changes

- 66925c5: chore: expose tsdown as spark-build
- Updated dependencies [66925c5]
  - @sebspark/openapi-auth-iam@3.0.8
  - @sebspark/openapi-core@4.0.9

## 4.0.7

### Patch Changes

- cacbaf5: chore: upgrade dependencies
- Updated dependencies [cacbaf5]
  - @sebspark/openapi-auth-iam@3.0.7
  - @sebspark/openapi-core@4.0.8
  - @sebspark/retry@1.0.2

## 4.0.6

### Patch Changes

- c32b9e3: chore: migrate to tsdown
- Updated dependencies [c32b9e3]
  - @sebspark/openapi-auth-iam@3.0.5
  - @sebspark/openapi-core@4.0.7

## 4.0.5

### Patch Changes

- 0ba06f2: fix: dependencies

## 4.0.4

### Patch Changes

- 5bf3ac7: chore: update dependencies for express-serve-static-core
- Updated dependencies [5bf3ac7]
  - @sebspark/openapi-core@4.0.4

## 4.0.3

### Patch Changes

- 4b210c2: Standardized on a common build script
- Updated dependencies [4b210c2]
  - @sebspark/openapi-auth-iam@3.0.3
  - @sebspark/openapi-core@4.0.3
  - @sebspark/otel@2.0.5

## 4.0.2

### Patch Changes

- 7e5c2e9: Switched to new tsconfig with moduleResolution=bundler
- Updated dependencies [7e5c2e9]
  - @sebspark/openapi-auth-iam@3.0.2
  - @sebspark/openapi-core@4.0.2
  - @sebspark/retry@1.0.1
  - @sebspark/otel@2.0.2

## 4.0.1

### Patch Changes

- d801e1e: Updated dependencies and fixed some exports
- Updated dependencies [d801e1e]
  - @sebspark/openapi-auth-iam@3.0.1
  - @sebspark/openapi-core@4.0.1
  - @sebspark/otel@2.0.1

## 4.0.0

### Major Changes

- 0864ec2: ESM only. Minimum node version 22

### Patch Changes

- Updated dependencies [0864ec2]
- Updated dependencies [0864ec2]
  - @sebspark/openapi-auth-iam@3.0.0
  - @sebspark/openapi-core@4.0.0
  - @sebspark/otel@2.0.0
  - @sebspark/retry@1.0.0

## 3.0.1

### Patch Changes

- 3a40e49: Cleaned up dependencies
- Updated dependencies [3a40e49]
  - @sebspark/openapi-auth-iam@2.0.1
  - @sebspark/openapi-core@3.0.1
  - @sebspark/retry@0.1.2
  - @sebspark/otel@1.1.4

## 3.0.0

### Major Changes

- 604c94a: All logging is done through @sepspark/otel

### Patch Changes

- Updated dependencies [604c94a]
- Updated dependencies [604c94a]
  - @sebspark/openapi-auth-iam@2.0.0
  - @sebspark/openapi-core@3.0.0
  - @sebspark/otel@1.1.3

## 2.4.2

### Patch Changes

- 5c6e183: Updated dependencies
- Updated dependencies [5c6e183]
  - @sebspark/openapi-core@2.3.4

## 2.4.1

### Patch Changes

- 9140e2b: bump axios to ^1.12.0
- Updated dependencies [9140e2b]
  - @sebspark/openapi-core@2.3.2

## 2.4.0

### Minor Changes

- a3fd21e: Adds Gateway Graphql Client

## 2.3.0

### Minor Changes

- 1ef8116: Wrap query in Serialized<> type

## 2.2.3

### Patch Changes

- 06948d0: Updated dependencies
- Updated dependencies [06948d0]
  - @sebspark/openapi-core@2.2.1

## 2.2.2

### Patch Changes

- e5df55d: Fix debug logging

## 2.2.1

### Patch Changes

- d33f146: Add debug logging for serializer

## 2.2.0

### Minor Changes

- f4b36e9: Ability to specify timeout for requests

### Patch Changes

- Updated dependencies [f4b36e9]
  - @sebspark/openapi-core@2.2.0

## 2.1.10

### Patch Changes

- dad93d8: Error logs for token generation

## 2.1.9

### Patch Changes

- 027b65b: Each typed client now has its own axios instance so interceptors don't get mixed up

## 2.1.8

### Patch Changes

- 119117d: Fix support for boolean query params.

## 2.1.7

### Patch Changes

- bbb6d97: Tidying up debug logs
- 59de1b8: Patch axios
- Updated dependencies [59de1b8]
  - @sebspark/openapi-core@2.1.3

## 2.1.6

### Patch Changes

- ac217da: Fix header iterator.
- Updated dependencies [ac217da]
  - @sebspark/openapi-core@2.1.2

## 2.1.5

### Patch Changes

- 5a06650: Use baseUrl from request; don't add /

## 2.1.4

### Patch Changes

- 927eddc: Pass full URL to authorizationTokenGenerator

## 2.1.3

### Patch Changes

- edffdcc: Better debug logging.

## 2.1.2

### Patch Changes

- 47d6196: Add debug logging.

## 2.1.1

### Patch Changes

- dd7248b: Fix url references

## 2.1.0

### Minor Changes

- ee5cc7e: Added support for specifying api token generator with auto-refresh when using openapi client.

### Patch Changes

- Updated dependencies [ee5cc7e]
  - @sebspark/openapi-core@2.1.0

## 2.0.1

### Patch Changes

- fde8ea1: Update dependencies.
- Updated dependencies [fde8ea1]
  - @sebspark/openapi-core@2.0.1

## 2.0.0

### Major Changes

- 1ef46ab: Updated express to v5

### Patch Changes

- Updated dependencies [1ef46ab]
  - @sebspark/openapi-core@2.0.0

## 1.6.1

### Patch Changes

- 5aa2b5a: forward http(s)Agent through arg merge

## 1.6.0

### Minor Changes

- b288618: support for http(s) agent in axios request

### Patch Changes

- Updated dependencies [b288618]
  - @sebspark/openapi-core@1.6.0

## 1.5.1

### Patch Changes

- b48ad58: Fix error converting circular structure to JSON

## 1.5.0

### Minor Changes

- 40820fe: Inject logger in typedClient

## 1.4.5

### Patch Changes

- 8308772: Updated vulnerable dependencies (express and axios)
- Updated dependencies [8308772]
  - @sebspark/openapi-core@1.5.4

## 1.4.4

### Patch Changes

- 7548d7c: bump axios from 1.7.2 to 1.7.4
- Updated dependencies [7548d7c]
  - @sebspark/openapi-core@1.5.2

## 1.4.3

### Patch Changes

- 93a37b3: Patch dependencies
- Updated dependencies [93a37b3]
  - @sebspark/openapi-core@1.5.1
  - @sebspark/retry@0.1.1

## 1.4.2

### Patch Changes

- f73d4b4: Handle numbers in parameter serializer

## 1.4.1

### Patch Changes

- 59d6089: Fixes a bug where a GET request gets sent with the Content-Length header set to 2, because data is {}. This causes a problem with some load balancers.

## 1.4.0

### Minor Changes

- eb6719b: Redis implementation

## 1.3.2

### Patch Changes

- 950590a: Serializer preserves commas in strings

## 1.3.1

### Patch Changes

- 772d39b: Fixed a bug in array serialization

## 1.3.0

### Minor Changes

- 008c27a: Added params serializer options for arrays

### Patch Changes

- Updated dependencies [008c27a]
  - @sebspark/openapi-core@1.4.0

## 1.2.0

### Minor Changes

- 06176d0: Updated Client to support undocumented headers

### Patch Changes

- Updated dependencies [06176d0]
  - @sebspark/openapi-core@1.3.0

## 1.1.0

### Minor Changes

- a71af0c: Dates are now typed as Date, except for after serialization

### Patch Changes

- Updated dependencies [a71af0c]
  - @sebspark/openapi-core@1.1.0

## 1.0.0

### Major Changes

- ae03155: First major version. Typegen now accepts json and yaml. It also accepts either a file or a dir as input. Server and Client now return objects containing data and headers.

### Patch Changes

- Updated dependencies [ae03155]
  - @sebspark/openapi-core@1.0.0

## 0.2.0

### Minor Changes

- fc423aa: Split retry into a separate package

### Patch Changes

- Updated dependencies [fc423aa]
  - @sebspark/retry@0.1.0

## 0.1.0

### Minor Changes

- f20c83b: First implementation of OpenAPI -> Typescript with server an client

### Patch Changes

- Updated dependencies [f20c83b]
  - @sebspark/openapi-core@0.1.0
