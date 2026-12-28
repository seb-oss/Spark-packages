# @sebspark/openapi-typegen

## 5.3.11

### Patch Changes

- Updated dependencies [635bf80]
  - @sebspark/openapi-core@4.1.31

## 5.3.10

### Patch Changes

- 423590e: chore(deps): bump prettier from 3.10.2 to 3.10.3

## 5.3.9

### Patch Changes

- 0ea8488: chore(deps): bump yargs from 18.2.0 to 18.2.1

## 5.3.8

### Patch Changes

- 1291c1f: Maintenance updates for build/tooling consistency:
  
  - update `@sebspark/openapi-typegen` to `prettier@3.10.2`
  - set `type: "module"` for `@sebspark/retry` and `@sebspark/avsc-ts`
  - align tsdown configs to avoid legacy CJS warning noise in `@sebspark/retry` and `@sebspark/avsc-ts`
  - fix `@sebspark/trading-hours` tsdown config export
  - update `@sebspark/tsconfig` shared tsdown config logger handling for clean maintenance output
- @sebspark/openapi-core@4.1.30

## 5.3.7

### Patch Changes

- Updated dependencies [2b1fe1e]
  - @sebspark/openapi-core@4.1.29

## 5.3.6

### Patch Changes

- 66987a6: chore(deps): bump prettier from 3.9.10 to 3.10.1

## 5.3.5

### Patch Changes

- 1cd213e: Updated dependencies
- Updated dependencies [1cd213e]
  - @sebspark/openapi-core@4.1.28

## 5.3.4

### Patch Changes

- Updated dependencies [907ebc8]
  - @sebspark/openapi-core@4.1.27

## 5.3.3

### Patch Changes

- 176ea40: Fix how the parser handles some valid and some invalid OpenAPI documents:

  - An inline parameter that uses `content` instead of `schema` is now typed as `unknown`. Before, it crashed.
  - A component request body without `application/json` content is now skipped. Before, it crashed.
  - A property defined only by `oneOf` or `anyOf` is now typed as the union of its alternatives. Before, it became `unknown`.
  - An `apiKey` security scheme without `name` now throws a clear error. Before, it generated a header called `undefined`.

  References are now detected with a type guard instead of type casts. The generated code is otherwise unchanged.

- Updated dependencies [176ea40]
- Updated dependencies [176ea40]
  - @sebspark/openapi-core@4.1.26

## 5.3.2

### Patch Changes

- Updated dependencies [10aba82]
  - @sebspark/openapi-core@4.1.25

## 5.3.1

### Patch Changes

- ad1e80f: Updated dependencies
- Updated dependencies [ad1e80f]
  - @sebspark/openapi-core@4.1.24

## 5.3.0

### Minor Changes

- a20a069: Apply path-level `parameters` to every operation under the path.

## 5.2.6

### Patch Changes

- 164d6e0: Updated dependencies

## 5.2.5

### Patch Changes

- 9f44fbd: Updated dependencies
- Updated dependencies [9f44fbd]
  - @sebspark/openapi-core@4.1.23

## 5.2.4

### Patch Changes

- 66ac832: * Upgraded to TypeScript 7
  - Replaced tsup with tsdown for package builds
  - Fixed cli-tester stdout parsing, resolving flaky e2e tests across the repo
  - Patched vulnerable transitive dependencies (uuid, socket.io-parser, and others)
- Updated dependencies [66ac832]
  - @sebspark/openapi-core@4.1.22

## 5.2.3

### Patch Changes

- eefb531: Updated dependencies
- Updated dependencies [eefb531]
  - @sebspark/openapi-core@4.1.21

## 5.2.2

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

## 5.2.1

### Patch Changes

- @sebspark/openapi-core@4.1.20

## 5.2.0

### Minor Changes

- 3111112: Openapi client args are now PartiallySerialized

  Also: dependency updates

## 5.1.10

### Patch Changes

- Updated dependencies [e0eda57]
  - @sebspark/openapi-core@4.1.19

## 5.1.9

### Patch Changes

- a6c27f3: Updated dependencies

## 5.1.8

### Patch Changes

- 939778a: Request is never undefined

## 5.1.7

### Patch Changes

- Updated dependencies [97fe7da]
  - @sebspark/openapi-core@4.1.18

## 5.1.6

### Patch Changes

- Updated dependencies [c5e9c99]
  - @sebspark/openapi-core@4.1.17

## 5.1.5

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

## 5.1.4

### Patch Changes

- 7d8cc98: Dependabot dependency updates
- Updated dependencies [7d8cc98]
  - @sebspark/openapi-core@4.1.15

## 5.1.3

### Patch Changes

- 8a120f6: Updated dependencies for all and docs for emulator
- Updated dependencies [8a120f6]
  - @sebspark/openapi-core@4.1.14

## 5.1.2

### Patch Changes

- Updated dependencies [764bac9]
  - @sebspark/openapi-core@4.1.13

## 5.1.1

### Patch Changes

- Updated dependencies [e732b02]
  - @sebspark/openapi-core@4.1.12

## 5.1.0

### Minor Changes

- 35d5f20: Express Request properties are now reachable

## 5.0.27

### Patch Changes

- Updated dependencies [e9a7a28]
  - @sebspark/openapi-core@4.1.11

## 5.0.26

### Patch Changes

- 4e12590: Updated dependencies
- Updated dependencies [4124516]
- Updated dependencies [4e12590]
  - @sebspark/openapi-core@4.1.10

## 5.0.25

### Patch Changes

- Updated dependencies [4468501]
  - @sebspark/openapi-core@4.1.9

## 5.0.24

### Patch Changes

- Updated dependencies [aff5f58]
  - @sebspark/openapi-core@4.1.8

## 5.0.23

### Patch Changes

- Updated dependencies [e734e5a]
  - @sebspark/openapi-core@4.1.7

## 5.0.22

### Patch Changes

- Updated dependencies [50aa72a]
  - @sebspark/openapi-core@4.1.6

## 5.0.21

### Patch Changes

- Updated dependencies [91aed80]
  - @sebspark/openapi-core@4.1.5

## 5.0.20

### Patch Changes

- 574264d: Updated dependencies

## 5.0.19

### Patch Changes

- 67871de: Otel now warns on stdout. Also dependency updates.

## 5.0.18

### Patch Changes

- 736a0b3: No bundling of packages in packages
- Updated dependencies [736a0b3]
  - @sebspark/openapi-core@4.1.4

## 5.0.17

### Patch Changes

- Updated dependencies [ed8453b]
  - @sebspark/openapi-core@4.1.3

## 5.0.16

### Patch Changes

- Updated dependencies [2241dc7]
  - @sebspark/openapi-core@4.1.2

## 5.0.15

### Patch Changes

- Updated dependencies [063d384]
  - @sebspark/openapi-core@4.1.1

## 5.0.14

### Patch Changes

- Updated dependencies [d164617]
  - @sebspark/openapi-core@4.1.0

## 5.0.13

### Patch Changes

- Updated dependencies [043373c]
  - @sebspark/openapi-core@4.0.14

## 5.0.12

### Patch Changes

- 9b8d277: chore: array query params can be single item

## 5.0.11

### Patch Changes

- 11a11ce: Updated dependencies
- Updated dependencies [11a11ce]
  - @sebspark/openapi-core@4.0.13

## 5.0.10

### Patch Changes

- 0eac178: fix: allOf should generate an array

## 5.0.8

### Patch Changes

- 48ab717: Updated dependencies
- Updated dependencies [48ab717]
  - @sebspark/openapi-core@4.0.11

## 5.0.7

### Patch Changes

- e0cb5ee: Updated build from tsup to tsdown

## 5.0.6

### Patch Changes

- cc28876: Updated dependencies
- Updated dependencies [cc28876]
  - @sebspark/openapi-core@4.0.10

## 5.0.5

### Patch Changes

- 7df8217: Updated dependencies

## 5.0.4

### Patch Changes

- 555a0fc: chore: export Request from express-serve-static-core, add axios-auth-refresh dependency
- Updated dependencies [555a0fc]
  - @sebspark/openapi-core@4.0.5

## 5.0.3

### Patch Changes

- 4b210c2: Standardized on a common build script
- Updated dependencies [4b210c2]
  - @sebspark/openapi-core@4.0.3

## 5.0.2

### Patch Changes

- 7e5c2e9: Switched to new tsconfig with moduleResolution=bundler
- Updated dependencies [7e5c2e9]
  - @sebspark/openapi-core@4.0.2

## 5.0.1

### Patch Changes

- d801e1e: Updated dependencies and fixed some exports
- Updated dependencies [d801e1e]
  - @sebspark/openapi-core@4.0.1

## 5.0.0

### Major Changes

- 0864ec2: ESM only. Minimum node version 22

### Patch Changes

- Updated dependencies [0864ec2]
  - @sebspark/openapi-core@4.0.0

## 4.0.1

### Patch Changes

- 3a40e49: Cleaned up dependencies
- Updated dependencies [3a40e49]
  - @sebspark/openapi-core@3.0.1

## 4.0.0

### Major Changes

- 604c94a: All logging is done through @sepspark/otel

### Patch Changes

- Updated dependencies [604c94a]
  - @sebspark/openapi-core@3.0.0

## 3.0.2

### Patch Changes

- 13a1692: Updated yargs dependency

## 3.0.1

### Patch Changes

- 5c6e183: Updated dependencies
- Updated dependencies [5c6e183]
  - @sebspark/openapi-core@2.3.4

## 3.0.0

### Major Changes

- ab95efe: Update wrapper around query parameters to convert primitives to strings since that's what's actually returned by Node.

### Patch Changes

- Updated dependencies [ab95efe]
  - @sebspark/openapi-core@2.3.0

## 2.3.2

### Patch Changes

- eeffca3: Do not use Serialized<> for client types

## 2.3.1

### Patch Changes

- 744b05f: Updated dependencies

## 2.3.0

### Minor Changes

- 1ef8116: Wrap query in Serialized<> type

## 2.2.0

### Minor Changes

- 22f4144: Export server paths as separate type
- 601f782: Update tests

### Patch Changes

- 06948d0: Updated dependencies
- Updated dependencies [06948d0]
  - @sebspark/openapi-core@2.2.1

## 2.1.0

### Minor Changes

- e4665c0: Adds 400 errors to server components.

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

## 1.11.0

### Minor Changes

- 37984eb: Enums are now exported as a const (MY_ENUM_VALUES) and a type (MyEnum)

## 1.10.0

### Minor Changes

- 894bf2e: remove yarn as a dependency

## 1.9.0

### Minor Changes

- 052ad11: Added support for additionalProperties

## 1.8.5

### Patch Changes

- b7a0309: Handle array enums using oneOf in type generation

## 1.8.4

### Patch Changes

- 93a37b3: Patch dependencies
- Updated dependencies [93a37b3]
  - @sebspark/openapi-core@1.5.1

## 1.8.3

### Patch Changes

- f328065: allow Request as a type name

## 1.8.2

### Patch Changes

- 40391e0: Server and Client are only generated if paths exist

## 1.8.1

### Patch Changes

- d3e8dfa: Fixed parsing of inline items in arrays

## 1.8.0

### Minor Changes

- 23950b4: Now parses alias for primitive type

## 1.7.3

### Patch Changes

- ad6abf8: Revert date parsing

## 1.7.2

### Patch Changes

- cc78f28: Parse date strings as strings instead of JS Date objects

## 1.7.1

### Patch Changes

- e693b62: Fixed type generation for array of unknown

## 1.7.0

### Minor Changes

- f794941: Now handles inline enums and unspecified arrays

## 1.6.0

### Minor Changes

- e1ddbab: Added support for securitySchemes. Headers are now in lowercase on server

### Patch Changes

- Updated dependencies [e1ddbab]
  - @sebspark/openapi-core@1.2.0

## 1.5.1

### Patch Changes

- a07db16: Fix naming error

## 1.5.0

### Minor Changes

- 58c96a0: Support for domain style names (com.domain.card => com_domain_Card)

## 1.4.1

### Patch Changes

- 85cf047: Fixed domain type names

## 1.4.0

### Minor Changes

- 82ca2e3: Improved handling of oneOf with discriminator

## 1.3.0

### Minor Changes

- 9303c31: Added parsing of oneOf with discriminator

## 1.2.1

### Patch Changes

- be1c2e5: Fixed generation of arrays with inline definition

## 1.2.0

### Minor Changes

- a71af0c: Dates are now typed as Date, except for after serialization

### Patch Changes

- Updated dependencies [a71af0c]
  - @sebspark/openapi-core@1.1.0

## 1.1.0

### Minor Changes

- 7611bda: Added support for empty type definitions and allOf in properties

## 1.0.0

### Major Changes

- ae03155: First major version. Typegen now accepts json and yaml. It also accepts either a file or a dir as input. Server and Client now return objects containing data and headers.

### Patch Changes

- Updated dependencies [ae03155]
  - @sebspark/openapi-core@1.0.0

## 0.2.0

### Minor Changes

- 9dec71a: Adds stripped Request to server handlers

## 0.1.1

### Patch Changes

- ca9b6f2: If all properties of args are optional, args is now optional

## 0.1.0

### Minor Changes

- f20c83b: First implementation of OpenAPI -> Typescript with server an client

### Patch Changes

- Updated dependencies [f20c83b]
  - @sebspark/openapi-core@0.1.0
