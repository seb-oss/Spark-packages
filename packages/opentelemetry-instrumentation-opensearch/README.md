# `@sebspark/opentelemetry-instrumentation-opensearch`

OTEL auto instrumentation for OpenSearch

Patches `@opensearch-project/opensearch`'s `Transport` to create `db` CLIENT spans for every request. By default the db span is set as the active context so HTTP child spans are properly parented and W3C trace headers are propagated outbound.

## Use

```ts
import { OpenSearchInstrumentation } from '@sebspark/opentelemetry-instrumentation-opensearch'
import { registerInstrumentations } from '@opentelemetry/instrumentation'

registerInstrumentations({
  instrumentations: [new OpenSearchInstrumentation()],
})
```

## Supported versions

- Node.js 24 or later
- `@opensearch-project/opensearch` 2.x and 3.x
- OpenSearch server 2.x and 3.x

The package is ESM-only; CommonJS is not supported.

### Query capture

By default, request bodies are not captured and `db.query.text` is omitted. To capture raw search queries, provide `dbStatementSerializer` explicitly. Non-search request bodies are never captured.

```ts
new OpenSearchInstrumentation({
  dbStatementSerializer: (params) => JSON.stringify(params.body),
})
```

Raw queries can contain sensitive data. Use a custom serializer to redact fields before capture:

```ts
new OpenSearchInstrumentation({
  dbStatementSerializer: (params) => {
    const body = params.body as Record<string, unknown>
    return JSON.stringify({ ...body, password: '[redacted]' })
  },
})
```

### Adding custom attributes before the request

Use `requestHook` to attach attributes to each span before the request is sent:

```ts
new OpenSearchInstrumentation({
  requestHook: (span, params) => {
    span.setAttribute('app.opensearch.method', params.method)
  },
})
```

### Adding custom attributes from the response

Use `responseHook` to attach attributes derived from the response (only called on success):

```ts
new OpenSearchInstrumentation({
  responseHook: (span, response) => {
    span.setAttribute('app.opensearch.hits', response.body?.hits?.total?.value ?? 0)
  },
})
```

### Recording the client library version

Set `moduleVersionAttributeName` to record which version of `@opensearch-project/opensearch` made the request:

```ts
new OpenSearchInstrumentation({
  moduleVersionAttributeName: 'opensearch.client.version',
})
```

### Suppressing HTTP child spans

By default the db span is set as the active context, so an HTTP instrumentation layer (if registered) will create a child span under it. To suppress all child spans instead:

```ts
new OpenSearchInstrumentation({ suppressInternalInstrumentation: true })
```

## Produced spans

Span name follows the pattern `<operation> <index>` (e.g. `search asset_v0.1.3`) or just `<operation>` for index-less operations like `bulk`. Operation names and path parameters come from the generated OpenSearch API schema. Unknown or ambiguous routes fall back to the raw path.

### Endpoint metadata

Operation IDs, route templates, and path parameters are generated from the pinned OpenSearch API specification. To refresh them, update the specification commit in `scripts/generate-endpoints.mjs` and run `yarn workspace @sebspark/opentelemetry-instrumentation-opensearch generate:endpoints`.

### Request attributes

Set at span creation, before the request is sent.

| Attribute | Type | Example | Notes |
|---|---|---|---|
| `db.system.name` | string | `opensearch` | Always set |
| `db.operation.name` | string | `search` | Operation identifier from the OpenSearch API schema. Omitted for unknown or ambiguous routes |
| `db.collection.name` | string | `asset_v0.1.3` | Omitted for cluster-level operations like `_bulk` |
| `db.operation.parameter.<key>` | string | `db.operation.parameter.id="123"` | Dynamic URL path parameters, including `index` when present |
| `db.operation.batch.size` | number | `2` | Number of operations in a bulk request |
| `http.request.method` | string | `POST` | HTTP method of the request |
| `db.query.text` | string | `{"query":{"match_all":{}}}` | Serialized search body. Omitted by default; requires an explicit `dbStatementSerializer`. Non-search bodies are never captured |

### Response attributes

Set on the span after a successful response. Response status, URL, and network attributes are also captured when an error response is received.

#### Always present on search responses

| Attribute | Type | Example | Description |
|---|---|---|---|
| `server.address` | string | `opensearch.example.com` | Configured database endpoint |
| `server.port` | number | `9200` | Shared configured endpoint port. Omitted for the protocol default or when configured ports differ |
| `network.peer.address` | string | `opensearch-node-2.example.com` | Node that handled the request |
| `network.peer.port` | number | `9200` | Port of the node that handled the request |
| `url.full` | string | `https://opensearch.example.com:9200/my-index/_search` | Full request URL without credentials; sensitive query values are replaced with `REDACTED` |
| `db.response.status_code` | string | `200` | HTTP status code of the response |
| `db.namespace` | string | `production-cluster` | OpenSearch cluster name, when returned by the cluster |
| `opensearch.took` | number | `5` | Time in milliseconds OpenSearch spent executing the request |
| `opensearch.timed_out` | boolean | `false` | Whether the request hit the `timeout` threshold |
| `opensearch.shards.total` | number | `5` | Total number of shards the request was executed against |
| `opensearch.shards.successful` | number | `5` | Number of shards that responded successfully |
| `opensearch.shards.failed` | number | `0` | Number of shards that failed |
| `opensearch.hits.total` | number | `42` | Total number of matching documents |

With multiple configured endpoints, `server.address` is a comma-separated list of unique hosts in configured order.

#### Conditionally present

These attributes only appear when specific conditions are met, either because OpenSearch omits them by default or because they require the query to opt in.

| Attribute | Type | Condition | When to use |
|---|---|---|---|
| `opensearch.shards.skipped` | number | Present when OpenSearch skips shards, e.g. when using `_routing` or shard-level filtering | Useful for verifying that routing is working as intended — a high skipped count means fewer shards are doing work |
| `opensearch.terminated_early` | boolean | Present when the query includes `terminate_after: N` in the request body | Use `terminate_after` when you want to cap result collection for performance reasons (e.g. existence checks). The attribute tells you whether the cap was actually hit |
| `opensearch.phase_took.*` | number | Present when the request uses `search_type: 'dfs_query_then_fetch'` | Use DFS search type when accurate relevance scoring across shards matters (e.g. small indices or cross-shard ranking). The phase breakdown lets you identify which phase dominates latency |

To enable `phase_took`, set `search_type` to `dfs_query_then_fetch` and `phase_took` to `true`:

```ts
client.search({
  index: 'my_index',
  search_type: 'dfs_query_then_fetch',
  phase_took: true,
  body: { query: { ... } },
})
```

To enable `terminated_early`, set `terminate_after` in the query body:

```ts
client.search({
  index: 'my_index',
  body: {
    terminate_after: 1000,
    query: { ... },
  },
})
```

#### `opensearch.phase_took.*` fields

| Attribute | Description |
|---|---|
| `opensearch.phase_took.can_match` | Time spent determining which shards can match the query |
| `opensearch.phase_took.dfs_pre_query` | Time spent collecting term statistics across shards before the query phase |
| `opensearch.phase_took.dfs_query` | Time spent executing the query using globally collected term statistics |
| `opensearch.phase_took.expand` | Time spent expanding results (e.g. for collapse/inner hits) |
| `opensearch.phase_took.fetch` | Time spent fetching document source and fields |
| `opensearch.phase_took.query` | Time spent in the standard query phase |

### Error attributes

On failure the span is given `Error` status, the exception is recorded, and the `error.type` attribute is set. If the failure is an OpenSearch `ResponseError`, `error.type` is the HTTP status code (as a string); otherwise it is the exception name.

### Metrics

The instrumentation emits the stable OpenTelemetry database client metric:

| Metric | Type | Unit | Description |
|---|---|---|---|
| `db.client.operation.duration` | Histogram | `s` | Duration of database client operations, measured from the caller's perspective |

The current semantic-convention schema URL is `https://opentelemetry.io/schemas/1.45.0`. Histogram buckets are `[0.001, 0.0025, 0.005, 0.01, 0.025, 0.05, 0.1, 0.25, 0.5, 1, 2.5, 5, 10]` seconds.

The metric includes the same `db.system.name`, `db.operation.name`, and `db.collection.name` attributes as the span. On failure it also includes `error.type`; on success it includes `server.address`, `server.port`, and `db.response.status_code` when available.

## Stability

From 1.0, `OpenSearchInstrumentation`, `OpenSearchInstrumentationConfig`, and the documented span and metric names and attributes form the stable public contract. This includes the OpenSearch-specific `opensearch.*` attributes.

Each telemetry scope identifies its OpenTelemetry semantic-convention schema URL. Changes to documented names, units, configuration semantics, or schema versions require a major release. Bug fixes preserve existing behavior wherever possible, and additive optional attributes do not break existing queries or dashboards.

## Migrating to 1.0

- Use Node.js 24 or later and import the package from ESM.
- Replace `db.opensearch.*` span attributes with `opensearch.*`.
- Replace `db.opensearch.duration_ms` dashboards and alerts with the `db.client.operation.duration` histogram in seconds. Keep `opensearch.took` only for server-reported OpenSearch execution time in milliseconds.
- Provide `dbStatementSerializer` explicitly if raw search queries should be captured. Request bodies are omitted by default and non-search bodies are never captured.
- Use `server.address` for the configured endpoint and `network.peer.address` for the node that handled a request.
