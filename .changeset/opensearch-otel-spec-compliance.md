---
'@sebspark/opentelemetry-instrumentation-opensearch': minor
---

Align OpenSearch telemetry with the latest OpenTelemetry semantic conventions.

- Rename all OpenSearch-specific span attributes from the deprecated `db.opensearch.*` namespace to the DBMS namespace `opensearch.*`.
- Replace the non-standard `db.opensearch.duration_ms` span attribute with the standard `db.client.operation.duration` histogram metric (unit: seconds).
- Add standard request/response attributes: `http.request.method`, `url.full`, `db.response.status_code`, `db.operation.parameter.index`, and `error.type`.
- Update the README to reflect the new attribute and metric names.
