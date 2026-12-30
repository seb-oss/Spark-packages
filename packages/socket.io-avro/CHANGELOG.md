# @sebspark/socket.io-avro

## 0.1.33

### Patch Changes

- e434616: Routine maintenance: update Node runtime to 26.15.1, refresh pinned Docker images, and update dependencies.

## 0.1.32

### Patch Changes

- bec1f9d: chore(deps): bump socket.io-parser from 4.2.7 to 4.2.8

## 0.1.31

### Patch Changes

- 1cd213e: Updated dependencies

## 0.1.30

### Patch Changes

- d1b84ad: `socket.io` and `socket.io-client` are now optional peer dependencies. `/server` only needs `socket.io` and `/client` only needs `socket.io-client`, so client apps no longer get an unmet-peer warning for `socket.io`, and servers no longer get one for `socket.io-client`.

## 0.1.29

### Patch Changes

- eeee83c: Fix payloads with union fields being sent as JSON instead of Avro.

  Since 0.1.28, `wrapUnions: true` also applied to unions inside the payload schemas, such as a nullable field `["null", "string"]`. Plain values like `{ headline: 'Headline' }` failed to encode. Each such event logged "Error encoding packet" and fell back to JSON.

  The option now only applies to the packet's own unions. Payload fields encode and decode plain values, as in 0.1.27. A single schema still encodes as Avro, and a schema can still reference named types defined by an earlier one.

## 0.1.28

### Patch Changes

- 176ea40: Fix Avro encoding of event packets.

  - With a single schema in total, every event was silently sent as JSON instead of Avro. The packet type now uses `wrapUnions: true`, so the representation no longer depends on how many schemas there are. The binary format on the wire is unchanged.
  - Ack id `0`, which is the first ack in both socket.io client and server, was encoded as "no id", so the first acknowledgement never fired. It now round-trips.
  - Decoded packets now conform to socket.io's `Packet`: `id` and `attachments` are omitted when absent instead of being `null`.
  - `createAvroParser` returns real constructor types for `Encoder` and `Decoder`, and `AvroSocketPacket` describes the Avro representation exactly.

## 0.1.27

### Patch Changes

- e677416: Relaxed peer `socket.io` and `socket.io-client` to `^4.8.0`.

## 0.1.26

### Patch Changes

- c41d39d: Remove debug log

## 0.1.25

### Patch Changes

- 1af26ed: Debug input

## 0.1.24

### Patch Changes

- 9f44fbd: Updated dependencies
- Updated dependencies [9f44fbd]
  - @sebspark/avsc-isometric@0.4.17

## 0.1.23

### Patch Changes

- 66ac832: * Upgraded to TypeScript 7
  - Replaced tsup with tsdown for package builds
  - Fixed cli-tester stdout parsing, resolving flaky e2e tests across the repo
  - Patched vulnerable transitive dependencies (uuid, socket.io-parser, and others)
- Updated dependencies [66ac832]
  - @sebspark/avsc-isometric@0.4.16

## 0.1.22

### Patch Changes

- 2789b14: Use converted ArrayBuffer when processing

## 0.1.21

### Patch Changes

- e5db7d5: Handle ArrayBuffer in Avro decoding

## 0.1.20

### Patch Changes

- 035b0f5: Add exports for React Native

## 0.1.19

### Patch Changes

- eefb531: Updated dependencies
- Updated dependencies [eefb531]
  - @sebspark/avsc-isometric@0.4.15

## 0.1.18

### Patch Changes

- Updated dependencies [5e9fc45]
  - @sebspark/avsc-isometric@0.4.14

## 0.1.17

### Patch Changes

- Updated dependencies [264e665]
  - @sebspark/avsc-isometric@0.4.13

## 0.1.16

### Patch Changes

- Updated dependencies [242eb33]
  - @sebspark/avsc-isometric@0.4.12

## 0.1.15

### Patch Changes

- 7d8cc98: Dependabot dependency updates
- Updated dependencies [7d8cc98]
  - @sebspark/avsc-isometric@0.4.11

## 0.1.14

### Patch Changes

- 764bac9: Fix instanceof for HttpError subclasses

  Fix ANSI color detection in cli-tester input: `styleText('red', '> ')` includes the closing escape code immediately after the space, so it never matched Inquirer's output where the full message is wrapped in red. Detection now extracts only the opening ANSI code using a NUL probe. Also fixes green tick detection with the same approach. Tests added for both no-color and ANSI color modes.

  Fix promise-cache to treat persistor errors as a cache miss rather than propagating them to the caller. Both `get` and `set` failures are now silently swallowed so the cache is always a pure performance optimisation.

  Fix duplicate `makeType` helper in socket.io-avro parser spec (hoisted to module scope). Fix negated ternary and unused import in the same file.

## 0.1.13

### Patch Changes

- Updated dependencies [4e12590]
  - @sebspark/avsc-isometric@0.4.10

## 0.1.12

### Patch Changes

- Updated dependencies [67d6129]
  - @sebspark/avsc-isometric@0.4.9

## 0.1.11

### Patch Changes

- 67871de: Otel now warns on stdout. Also dependency updates.

## 0.1.10

### Patch Changes

- 6d72f97: Updated dependencies
- Updated dependencies [6d72f97]
  - @sebspark/avsc-isometric@0.4.8

## 0.1.9

### Patch Changes

- 736a0b3: No bundling of packages in packages
- Updated dependencies [736a0b3]
  - @sebspark/avsc-isometric@0.4.7

## 0.1.8

### Patch Changes

- Updated dependencies [ed8453b]
  - @sebspark/avsc-isometric@0.4.6

## 0.1.7

### Patch Changes

- Updated dependencies [2241dc7]
  - @sebspark/avsc-isometric@0.4.5

## 0.1.6

### Patch Changes

- Updated dependencies [063d384]
  - @sebspark/avsc-isometric@0.4.4

## 0.1.5

### Patch Changes

- Updated dependencies [c8dcadb]
  - @sebspark/avsc-isometric@0.4.3

## 0.1.4

### Patch Changes

- Updated dependencies [d1d35ec]
  - @sebspark/avsc-isometric@0.4.2

## 0.1.2

### Patch Changes

- Updated dependencies [aeb488a]
  - @sebspark/avsc-isometric@0.4.0

## 0.1.1

### Patch Changes

- 87902d9: Locked avsc-isometric version

## 0.1.0

### Minor Changes

- 0c29f25: Introduces Avro-based binary serialization for socket.io connections.

  @sebspark/avsc-isometric exposes more types necessary for @sebspark/socket.io-avro

### Patch Changes

- Updated dependencies [0c29f25]
  - @sebspark/avsc-isometric@0.3.0
