# Maintenance TODOs

## node-domexception deprecation

- **Package:** `node-domexception`
- **Current:** `1.0.0`
- **Target:** remove dependency
- **Blocker:** Brought in by `fetch-blob@3.2.0`, which is required by `node-fetch@3.3.2`. `node-fetch` has no newer 3.x release that drops `fetch-blob@3`, and upgrading to `node-fetch@4` would be a major migration.
- **Exposure:** Yarn audit reports a moderate deprecation advisory; no runtime exposure.
- **Upstream:** https://github.com/node-fetch/node-fetch
