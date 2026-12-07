---
"@sebspark/openapi-express": minor
---

Add an `instrumentation` option to `TypedRouter`. `instrumentation: false` turns off the router's own tracing and logging, for apps that instrument their handlers themselves. Defaults to `true`.
