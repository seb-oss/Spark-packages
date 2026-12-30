import type { TransportRequestParams } from '@opensearch-project/opensearch/lib/Transport.js'
import { diag } from '@opentelemetry/api'
import { isSearchOperation, parsePath } from './parse-path'
import type { OpenSearchInstrumentationConfig } from './types'

export const serializeBody = (
  params: TransportRequestParams,
  config: Pick<OpenSearchInstrumentationConfig, 'dbStatementSerializer'>
): string | undefined => {
  const normalizedParams =
    params.body === undefined ? { ...params, body: params.bulkBody } : params
  const { operation } = parsePath(params.path, params.method)
  if (!normalizedParams.body || !isSearchOperation(operation)) return undefined
  if (typeof config.dbStatementSerializer !== 'function') return undefined
  try {
    return config.dbStatementSerializer(normalizedParams)
  } catch (error) {
    diag.error('OpenSearch dbStatementSerializer failed', error)
    return undefined
  }
}
