import type { ApiResponse } from '@opensearch-project/opensearch/lib/Transport.js'
import {
  ATTR_DB_RESPONSE_STATUS_CODE,
  ATTR_SERVER_ADDRESS,
  ATTR_SERVER_PORT,
  ATTR_URL_FULL,
} from '@opentelemetry/semantic-conventions'

type Attributes = Record<string, string | number | boolean>

const SENSITIVE_QUERY_PARAMETERS = new Set([
  'X-Amz-Signature',
  'X-Amz-Credential',
  'X-Amz-Security-Token',
  'AWSAccessKeyId',
  'Signature',
  'sig',
  'X-Goog-Signature',
])

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null

const setNumber = (attrs: Attributes, key: string, value: unknown) => {
  if (typeof value === 'number') attrs[key] = value
}

const setBoolean = (attrs: Attributes, key: string, value: unknown) => {
  if (typeof value === 'boolean') attrs[key] = value
}

/**
 * Extracts span attributes from an OpenSearch response.
 *
 * The body is that of any API, so search fields are read only when present
 * with the expected type.
 */
export const extractResponseAttributes = (res: ApiResponse): Attributes => {
  const attrs: Attributes = {}

  if (res.statusCode != null)
    attrs[ATTR_DB_RESPONSE_STATUS_CODE] = String(res.statusCode)

  const connectionUrl = res.meta.connection.url
  if (connectionUrl instanceof URL) {
    const { hostname, port } = connectionUrl
    attrs[ATTR_SERVER_ADDRESS] = hostname
    if (port) attrs[ATTR_SERVER_PORT] = Number(port)

    const requestPath = res.meta.request.params.path
    if (requestPath != null) {
      const url = new URL(requestPath, connectionUrl.origin)
      for (const key of SENSITIVE_QUERY_PARAMETERS) {
        if (url.searchParams.has(key)) url.searchParams.set(key, 'REDACTED')
      }
      attrs[ATTR_URL_FULL] = url.href
    }
  }

  const body: unknown = res.body
  if (!isRecord(body)) return attrs

  if (typeof body.cluster_name === 'string') {
    attrs['db.namespace'] = body.cluster_name
  }
  setNumber(attrs, 'opensearch.took', body.took)
  setBoolean(attrs, 'opensearch.timed_out', body.timed_out)
  setBoolean(attrs, 'opensearch.terminated_early', body.terminated_early)

  const shards = body._shards
  if (isRecord(shards)) {
    setNumber(attrs, 'opensearch.shards.total', shards.total)
    setNumber(attrs, 'opensearch.shards.successful', shards.successful)
    setNumber(attrs, 'opensearch.shards.failed', shards.failed)
    setNumber(attrs, 'opensearch.shards.skipped', shards.skipped)
  }

  const phaseTook = body.phase_took
  if (isRecord(phaseTook)) {
    for (const phase of [
      'can_match',
      'dfs_pre_query',
      'dfs_query',
      'expand',
      'fetch',
      'query',
    ]) {
      setNumber(attrs, `opensearch.phase_took.${phase}`, phaseTook[phase])
    }
  }

  const hits = body.hits
  if (isRecord(hits) && isRecord(hits.total)) {
    setNumber(attrs, 'opensearch.hits.total', hits.total.value)
  }

  return attrs
}
