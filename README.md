# SEB Spark

Public packages published under the [@sebspark](https://www.npmjs.com/org/sebspark) organisation on NPM.

## Packages

### [@sebspark/logging](./packages/logging/)

## ⚠️ **Deprecated**

Deprecated. Use [`@sebspark/otel`](./packages/otel/) instead.

### [@sebspark/pubsub](./packages/pubsub/)

## ⚠️ **Deprecated**

This library is built on faulty assumptions for **Google PubSub**

1. Topics and subscriptions should typically be created through Terraform or some other form of infrastructure as code
2. Same thing goes for Schemas
3. If a subscription is created in code, it should be unique and removed on SIGTERM
4. Topics should not handle more than one message type

Use vanilla [@google-cloud/pubsub](https://www.npmjs.com/package/@google-cloud/pubsub) instead!

### [@sebspark/typed-router](./packages/typed-router/)

## ⚠️ **Deprecated**

Deprecated. Use the `@sebspark/openapi-*` packages instead.

### [@sebspark/tsconfig](./packages/tsconfig)

Default TypeScript configuration

### [@sebspark/iso-10383](./packages/iso-10383)

ISO-10383 Market Identification Codes (MIC).

### [@sebspark/iso-4217](./packages/iso-4217)

ISO-4217 currency codes.

### [@sebspark/avsc-ts](./packages/avsc-ts)

Generates Typescript from avro files

### [@sebspark/avsc-isometric](./packages/avsc-isometric)

A stripped down version of avsc which works in node, browser and react-native

### [@sebspark/openapi-typegen](./packages/openapi-typegen)

Generates types and a routerdefinition from OpenAPI specs

### [@sebspark/openapi-express](./packages/openapi-express)

A typed router for express based on type definitions from openapi-typegen

### [@sebspark/openapi-core](./packages/openapi-core)

Base types for OpenAPI/Typescript

### [@sebspark/openapi-client](./packages/openapi-client)

A typed REST client for the definitions from openapi-typegen

### [@sebspark/openapi-e2e](./packages/openapi-e2e)

End to end tests for openapi generator, express and client

### [@sebspark/retry](./packages/retry)

A helper for retrying any promise call (ex an http request) with error rules and backoff

### [@sebspark/opensearch](./packages/opensearch)

A wrapper for OpenSearch Client to assist with typed queries, indices etc

### [@sebspark/promise-cache](./packages/promise-cache)

A simple caching wrapper for promises.

### [@sebspark/trading-hours](./packages/trading-hours)

Find trading hours of a market, when it&#x27;s closed for holidays, or when it&#x27;s only open for part of the day.

### [@sebspark/gcp-iam](./packages/gcp-iam)

Google IAM utilities.

### [@sebspark/spanner-migrate](./packages/spanner-migrate)

Migration tool for Spanner DB

### [@sebspark/cli-tester](./packages/cli-tester)

A wrapper for child_process spawn to simplify interactive cli tests

### [@sebspark/openapi-auth-iam](./packages/openapi-auth-iam)

Token generator and refresh functions for OpenApi Client and Google IAM.

### [@sebspark/socket.io-gcp-pubsub-emitter](./packages/socket.io-gcp-pubsub-emitter)

A Socket.IO PubSub emitter, allowing to communicate with a group of Socket.IO servers from another Node.js process

### [@sebspark/test-iap](./packages/test-iap)

A fake IAP which can be used to run e2e tests

### [@sebspark/health-check](./packages/health-check)

An easy way to add health check routes to your API

### [@sebspark/otel](./packages/otel)

Open Telemetry implementation of logging, tracing and metrics

### [@sebspark/environment](./packages/environment)

Handle environment variables with assertion

### [@sebspark/socket.io-avro](./packages/socket.io-avro)

Avro parser and helpers for creating socket servers and socket clients using it

### [@sebspark/hyper-media](./packages/hyper-media)

Helpers for generating Hyper Media Entities and Links

### [@sebspark/opentelemetry-instrumentation-opensearch](./packages/opentelemetry-instrumentation-opensearch)

OTEL auto instrumentation for OpenSearch

### [@sebspark/emulator](./packages/emulator)

Helper for building emulators or test fakes

### [@sebspark/expect-eventually](./packages/expect-eventually)

Adds a chainable .eventually() to expect

### [@sebspark/idempotency](./packages/idempotency)

Idempotency guard for multi-step async processes, backed by Redis. Prevents duplicate execution when the same operation is triggered more than once concurrently.

### [@sebspark/memredis](./packages/memredis)

An in memory implementation of redis

### [@sebspark/pg-live](./packages/pg-live)

Share live Postgres rows between the processes that change them and the processes that read them, kept in memory through LISTEN/NOTIFY.

### [@sebspark/drizzle-live](./packages/drizzle-live)

Drizzle-typed live tables on top of @sebspark/pg-live: in-memory rows that stay current, typed from your Drizzle schema with its casing.

### [@sebspark/redis-live](./packages/redis-live)

A local, in-memory map in every process, backed by Redis and eventually consistent through publish/subscribe. Synchronous reads, writes that change memory at once, and entries that expire.

<!--NEW_PACKAGE-->

## Contributing

See [CONTRIBUTING.md](./CONTRIBUTING.md) for releases, automated updates and CI.

See [MAINTENANCE.md](./MAINTENANCE.md) for the weekly dependency and security maintenance routine.

### Get started

Install dependencies with `yarn`.

```
yarn
```

Run TypeScript for all packages in watch mode using `yarn dev` or a specific package using the [filter flag](https://turbo.build/repo/docs/core-concepts/monorepos/filtering), e.g., `yarn dev --filter @sebspark/otel`. Additional scripts for testing, linting, and building can be found in `package.json`.

### Testing

- `yarn smoketest` runs everything CI runs except e2e. The pre-push hook runs it on pushes to `main` and blocks the push if it fails. Husky only installs the hook when `yarn install` changes something, so `smoketest` switches it on too.
- `yarn lint` fixes what Biome can fix; `yarn lint:ci` only checks, fails on warnings, and is what `smoketest` and CI run.
- `yarn knip` finds unused files and dependencies. Packages are covered by default; only entry points other than `src/index.ts`, `src/cli.ts` and test files need a workspace in [knip.config.ts](./knip.config.ts).
- `yarn test:e2e` runs the e2e tests. They use [Testcontainers](https://testcontainers.com/) and need Docker. CI runs them on every PR and push.
- `yarn test:e2e` and `yarn test:e2e:watch` verify your local Docker daemon has `https://mirror.gcr.io` configured as a registry mirror before running tests.
- Configure the local daemon mirror in Docker Desktop (`Settings` → `Docker Engine`) or in the daemon config (`registry-mirrors`) before running e2e locally.
- CI configures Docker Hub with `https://mirror.gcr.io` as a daemon registry mirror in e2e jobs.

### Adding a new package

We use [Turborepo's code generation](https://turbo.build/repo/docs/core-concepts/monorepos/code-generation) to create new packages. Run the following command, provide it with information, and it will create a package with some default scripts and TypeScript configured.

```shell
yarn generate:package
```

### Install dependencies to package

We use Yarn [workspaces](https://classic.yarnpkg.com/lang/en/docs/workspaces/). To install a dependency to a specific workspace (package) use, for instance, `yarn workspace @sebspark/otel add @types/jest`. Note that the workspace name is the `name` defined in `package.json`, not the folder name.
