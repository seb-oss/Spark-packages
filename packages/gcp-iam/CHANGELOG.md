# @sebspark/gcp-iam

## 3.0.75

### Patch Changes

- Updated dependencies [e434616]
  - @sebspark/otel@5.1.5

## 3.0.74

### Patch Changes

- 6d69735: chore(deps): bump google-auth-library from 11.4.0 to 11.4.1
- f371ffa: chore(deps): bump @google-cloud/iam-credentials from 5.2.0 to 5.2.1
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

## 3.0.73

### Patch Changes

- ac908a3: chore(deps): bump google-auth-library from 11.3.4 to 11.4.0
- ca85507: chore(deps): bump @google-cloud/iam-credentials from 5.1.0 to 5.2.0

## 3.0.72

### Patch Changes

- Updated dependencies [8801835]
- Updated dependencies [735ae1a]
  - @sebspark/otel@5.1.3

## 3.0.71

### Patch Changes

- Updated dependencies [dfeca08]
- Updated dependencies [565bde4]
- Updated dependencies [8671ff1]
- Updated dependencies [e4eeeb5]
- Updated dependencies [54bda0c]
  - @sebspark/otel@5.1.2

## 3.0.70

### Patch Changes

- Updated dependencies [e8610e4]
- Updated dependencies [c26eb4b]
- Updated dependencies [5fcf115]
- Updated dependencies [b35401c]
- Updated dependencies [bdf6631]
- Updated dependencies [c0c82c5]
- Updated dependencies [07a777a]
- Updated dependencies [253e520]
- Updated dependencies [4550509]
- Updated dependencies [129869d]
- Updated dependencies [5170b4f]
- Updated dependencies [cc2cd18]
- Updated dependencies [f8489e6]
- Updated dependencies [cd5ba8f]
  - @sebspark/otel@5.1.1

## 3.0.69

### Patch Changes

- Updated dependencies [e3351f3]
  - @sebspark/otel@5.1.0

## 3.0.68

### Patch Changes

- Updated dependencies [0156108]
  - @sebspark/otel@5.0.4

## 3.0.67

### Patch Changes

- Updated dependencies [baf0f8c]
- Updated dependencies [36416fb]
- Updated dependencies [8b708cf]
- Updated dependencies [ecf15eb]
- Updated dependencies [6ce81aa]
- Updated dependencies [0a1a925]
- Updated dependencies [a39499e]
  - @sebspark/otel@5.0.3

## 3.0.66

### Patch Changes

- 1cd213e: Updated dependencies
- Updated dependencies [28f750c]
- Updated dependencies [1cd213e]
  - @sebspark/otel@5.0.2

## 3.0.65

### Patch Changes

- f7eda2d: chore(deps): bump google-auth-library from 11.3.2 to 11.3.3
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

## 3.0.64

### Patch Changes

- Updated dependencies [0e28924]
  - @sebspark/otel@5.0.0

## 3.0.63

### Patch Changes

- Updated dependencies [bb2a3d5]
  - @sebspark/otel@4.3.2

## 3.0.62

### Patch Changes

- Updated dependencies [75d5a5b]
  - @sebspark/otel@4.3.1

## 3.0.61

### Patch Changes

- Updated dependencies [5091491]
  - @sebspark/otel@4.3.0

## 3.0.60

### Patch Changes

- 176ea40: If token generation rejects with something other than an `Error`, that value is now logged as an `Error` with the value as its message. Previously the logger treated it as attributes, so the cause disappeared from the log message. `LruCache` no longer uses type assertions, and its behaviour is unchanged.
- Updated dependencies [176ea40]
  - @sebspark/otel@4.2.2

## 3.0.59

### Patch Changes

- Updated dependencies [7db408f]
  - @sebspark/otel@4.2.1

## 3.0.58

### Patch Changes

- 62d5aa5: chore(deps): bump google-auth-library from 11.3.1 to 11.3.2

## 3.0.57

### Patch Changes

- ad1e80f: Updated dependencies
- Updated dependencies [ad1e80f]
  - @sebspark/otel@4.2.0

## 3.0.56

### Patch Changes

- 9f44fbd: Updated dependencies
- Updated dependencies [9f44fbd]
  - @sebspark/otel@4.1.17

## 3.0.55

### Patch Changes

- 66ac832: * Upgraded to TypeScript 7
  - Replaced tsup with tsdown for package builds
  - Fixed cli-tester stdout parsing, resolving flaky e2e tests across the repo
  - Patched vulnerable transitive dependencies (uuid, socket.io-parser, and others)
- Updated dependencies [66ac832]
  - @sebspark/otel@4.1.16

## 3.0.54

### Patch Changes

- eefb531: Updated dependencies
- Updated dependencies [eefb531]
  - @sebspark/otel@4.1.15

## 3.0.53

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

## 3.0.52

### Patch Changes

- Updated dependencies [e0eda57]
  - @sebspark/otel@4.1.13

## 3.0.51

### Patch Changes

- Updated dependencies [26d55f0]
  - @sebspark/otel@4.1.12

## 3.0.50

### Patch Changes

- a6c27f3: Updated dependencies
- Updated dependencies [a6c27f3]
  - @sebspark/otel@4.1.11

## 3.0.49

### Patch Changes

- 97fe7da: Updated dependencies
- Updated dependencies [97fe7da]
  - @sebspark/otel@4.1.10

## 3.0.48

### Patch Changes

- Updated dependencies [264e665]
  - @sebspark/otel@4.1.9

## 3.0.47

### Patch Changes

- Updated dependencies [242eb33]
  - @sebspark/otel@4.1.8

## 3.0.46

### Patch Changes

- c5e9c99: Resolve protobufjs CVE by pinning to `8.3.0` across all affected packages via root resolutions. Upgraded OpenTelemetry packages to `0.218.0` (which also eliminates the previous hardpin on `protobufjs@8.0.1`), `axios` to `1.16.1`, `ws` to `8.20.1`, `qs` to `6.15.2`, and `@opentelemetry/semantic-conventions` to `1.41.1`.
- Updated dependencies [c5e9c99]
  - @sebspark/otel@4.1.7

## 3.0.45

### Patch Changes

- Updated dependencies [41bb8f2]
  - @sebspark/otel@4.1.6

## 3.0.44

### Patch Changes

- Updated dependencies [a62ddaa]
  - @sebspark/otel@4.1.5

## 3.0.43

### Patch Changes

- Updated dependencies [cf4ca8e]
  - @sebspark/otel@4.1.4

## 3.0.42

### Patch Changes

- 7d8cc98: Dependabot dependency updates
- Updated dependencies [7d8cc98]
  - @sebspark/otel@4.1.3

## 3.0.41

### Patch Changes

- 8a120f6: Updated dependencies for all and docs for emulator
- Updated dependencies [8a120f6]
  - @sebspark/otel@4.1.2

## 3.0.40

### Patch Changes

- Updated dependencies [e9a7a28]
  - @sebspark/otel@4.1.1

## 3.0.39

### Patch Changes

- Updated dependencies [7494311]
  - @sebspark/otel@4.1.0

## 3.0.38

### Patch Changes

- Updated dependencies [4124516]
- Updated dependencies [4e12590]
  - @sebspark/otel@4.0.1

## 3.0.37

### Patch Changes

- Updated dependencies [f07a679]
  - @sebspark/otel@4.0.0

## 3.0.36

### Patch Changes

- Updated dependencies [aff5f58]
  - @sebspark/otel@3.0.4

## 3.0.35

### Patch Changes

- Updated dependencies [ae4b9bf]
  - @sebspark/otel@3.0.3

## 3.0.34

### Patch Changes

- @sebspark/otel@3.0.2

## 3.0.33

### Patch Changes

- Updated dependencies [22bde73]
  - @sebspark/otel@3.0.1

## 3.0.32

### Patch Changes

- Updated dependencies [91aed80]
  - @sebspark/otel@3.0.0

## 3.0.31

### Patch Changes

- @sebspark/otel@2.2.3

## 3.0.30

### Patch Changes

- @sebspark/otel@2.2.2

## 3.0.29

### Patch Changes

- @sebspark/otel@2.2.1

## 3.0.28

### Patch Changes

- Updated dependencies [3d2415a]
  - @sebspark/otel@2.2.0

## 3.0.27

### Patch Changes

- Updated dependencies [67871de]
  - @sebspark/otel@2.1.8

## 3.0.26

### Patch Changes

- 6d72f97: Updated dependencies

## 3.0.25

### Patch Changes

- 736a0b3: No bundling of packages in packages
- Updated dependencies [736a0b3]
  - @sebspark/otel@2.1.7

## 3.0.24

### Patch Changes

- Updated dependencies [5e9294e]
  - @sebspark/otel@2.1.6

## 3.0.23

### Patch Changes

- Updated dependencies [23be838]
  - @sebspark/otel@2.1.5

## 3.0.22

### Patch Changes

- Updated dependencies [6cf0475]
  - @sebspark/otel@2.1.4

## 3.0.21

### Patch Changes

- Updated dependencies [8cd0201]
  - @sebspark/otel@2.1.3

## 3.0.20

### Patch Changes

- Updated dependencies [1c13543]
  - @sebspark/otel@2.1.2

## 3.0.19

### Patch Changes

- Updated dependencies [1485c2d]
  - @sebspark/otel@2.1.1

## 3.0.18

### Patch Changes

- Updated dependencies [c60b7a4]
  - @sebspark/otel@2.1.0

## 3.0.17

### Patch Changes

- Updated dependencies [2241dc7]
  - @sebspark/otel@2.0.14

## 3.0.16

### Patch Changes

- Updated dependencies [80e6230]
  - @sebspark/otel@2.0.13

## 3.0.15

### Patch Changes

- 112a381: Updated dependencies

## 3.0.14

### Patch Changes

- Updated dependencies [c8dcadb]
  - @sebspark/otel@2.0.12

## 3.0.13

### Patch Changes

- Updated dependencies [11a11ce]
  - @sebspark/otel@2.0.11

## 3.0.11

### Patch Changes

- 48ab717: Updated dependencies
- Updated dependencies [48ab717]
  - @sebspark/otel@2.0.9

## 3.0.10

### Patch Changes

- 8626deb: Updated vulnerable, transitive jws dependency
- Updated dependencies [8626deb]
  - @sebspark/otel@2.0.7

## 3.0.9

### Patch Changes

- cc28876: Updated dependencies

## 3.0.8

### Patch Changes

- 66925c5: chore: expose tsdown as spark-build

## 3.0.7

### Patch Changes

- cacbaf5: chore: upgrade dependencies

## 3.0.6

### Patch Changes

- c32b9e3: chore: migrate to tsdown

## 3.0.5

### Patch Changes

- 0ba06f2: fix: dependencies

## 3.0.4

### Patch Changes

- a528fb5: chore: make @sebspark/otel a dependency

## 3.0.3

### Patch Changes

- 4b210c2: Standardized on a common build script
- Updated dependencies [4b210c2]
  - @sebspark/otel@2.0.5

## 3.0.2

### Patch Changes

- 7e5c2e9: Switched to new tsconfig with moduleResolution=bundler
- Updated dependencies [7e5c2e9]
  - @sebspark/otel@2.0.2

## 3.0.1

### Patch Changes

- d801e1e: Updated dependencies and fixed some exports
- Updated dependencies [d801e1e]
  - @sebspark/otel@2.0.1

## 3.0.0

### Patch Changes

- Updated dependencies [0864ec2]
  - @sebspark/otel@2.0.0

## 2.0.1

### Patch Changes

- 3a40e49: Cleaned up dependencies
- Updated dependencies [3a40e49]
  - @sebspark/otel@1.1.4

## 2.0.0

### Major Changes

- 604c94a: All logging is done through @sepspark/otel

### Patch Changes

- Updated dependencies [604c94a]
  - @sebspark/otel@1.1.3

## 1.2.1

### Patch Changes

- b68f6fd: Fix ttl from seconds to milliseconds

## 1.2.0

### Minor Changes

- 7663922: Update cache strategy for gateway api token generation

## 1.1.1

### Patch Changes

- c8444d5: Better debug logging.

## 1.1.0

### Minor Changes

- d4fb078: Optional logger, support soft-fail.

## 1.0.0

### Major Changes

- ee5cc7e: Added support for specifying api token generator with auto-refresh when using openapi client.

## 0.4.1

### Patch Changes

- 4c522b4: Add debug logging of KeyID from IAM Client.

## 0.4.0

### Minor Changes

- 4a446a2: Breaking change: Change parameters in function getApiGatewayToken to pass a custom key to dont reuse the same jwt between user sessions, also to setup a custom ttl

### Patch Changes

- cbdf644: chore: reduce the cache ttl to 10 seconds

## 0.3.1

### Patch Changes

- de46799: log api gateway errors

## 0.3.0

### Minor Changes

- 0fc33ba: Support soft failure, meaning it returns an empty string on failure. The intended use is for local development when not running in a GCP context.

## 0.2.1

### Patch Changes

- 0a43670: Remove console.log

## 0.2.0

### Minor Changes

- bde79a2: Use google auth to get service account e-mail

## 0.1.0

### Minor Changes

- ecd11a1: Expose a method for generating a system JWT signed by the SA running the workload.
