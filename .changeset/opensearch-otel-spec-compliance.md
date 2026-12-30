---
'@sebspark/opentelemetry-instrumentation-opensearch': major
---

Stabilize the OpenSearch instrumentation at 1.0 with a documented Node.js, client, telemetry, and configuration contract.

- Require Node.js 24 or later and ESM; support OpenSearch client and server 2.x and 3.x.
- Rename OpenSearch-specific span attributes from `db.opensearch.*` to `opensearch.*` and add endpoint identifiers, path parameters, cluster namespace, and bulk operation counts.
- Replace `db.opensearch.duration_ms` with the `db.client.operation.duration` histogram in seconds, with monotonic timing and standard bucket boundaries.
- Omit request bodies by default. Raw search query capture now requires an explicit serializer; non-search bodies are never captured and sensitive URL query values are redacted.
- Distinguish configured server endpoints from selected nodes, record complete error response attributes, and emit the semantic-convention schema URL.
- Make instrumentation failures non-invasive and add compatibility coverage for OpenSearch 2.x and 3.x.
