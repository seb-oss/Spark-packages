import { writeFile } from 'node:fs/promises'
import { parse } from 'yaml'

const SPEC_COMMIT = 'e6f716f397b3284e176b922836cb326d75cb19ed'
const NAMESPACES = [
  '_core',
  'asynchronous_search',
  'block_cache',
  'cat',
  'cluster',
  'dangling_indices',
  'file_cache',
  'flow_framework',
  'geospatial',
  'indices',
  'ingest',
  'ingestion',
  'insights',
  'ism',
  'knn',
  'list',
  'ltr',
  'ml',
  'neural',
  'nodes',
  'notifications',
  'observability',
  'ppl',
  'query',
  'remote_store',
  'replication',
  'rollups',
  'rules',
  'search_pipeline',
  'search_relevance',
  'security',
  'security_analytics',
  'sm',
  'snapshot',
  'sql',
  'tasks',
  'transforms',
  'ubi',
  'views',
  'wlm',
]
const METHODS = new Set(['get', 'post', 'put', 'delete', 'head', 'patch', 'options'])

const endpoints = []
for (const namespace of NAMESPACES) {
  const url = `https://raw.githubusercontent.com/opensearch-project/opensearch-api-specification/${SPEC_COMMIT}/spec/namespaces/${namespace}.yaml`
  const response = await fetch(url)
  if (!response.ok) throw new Error(`${namespace}: HTTP ${response.status}`)
  const document = parse(await response.text())
  for (const [route, operations] of Object.entries(document.paths ?? {})) {
    for (const [method, definition] of Object.entries(operations)) {
      if (!METHODS.has(method) || definition['x-ignorable'] === true) continue
      const operation =
        definition['x-operation-group'] ??
        definition.operationId?.replace(/\.\d+$/, '')
      if (!operation) throw new Error(`Missing operation for ${method} ${route}`)
      endpoints.push({ method: method.toUpperCase(), operation, route })
    }
  }
}

endpoints.sort((a, b) =>
  a.route === b.route
    ? a.method.localeCompare(b.method)
    : a.route.localeCompare(b.route)
)

const source = `// Generated from opensearch-api-specification ${SPEC_COMMIT}.
// Run: yarn workspace @sebspark/opentelemetry-instrumentation-opensearch generate:endpoints

export interface Endpoint {
  method: string
  operation: string
  route: string
}

export const ENDPOINTS: Endpoint[] = ${JSON.stringify(endpoints, null, 2)}
`
await writeFile(new URL('../src/endpoints.generated.ts', import.meta.url), source)
console.log(`Generated ${endpoints.length} endpoint operations`)
