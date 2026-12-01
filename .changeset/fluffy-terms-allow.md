---
"@sebspark/otel": minor

---

Add `logger.setAttrs(attrs, { merge? })` to update a logger's default attributes after creation, so request-scoped values like `x-request-id` can be attached to all subsequent log calls on that logger instance without re-initializing it.
