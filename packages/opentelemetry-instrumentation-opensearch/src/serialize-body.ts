import type { TransportRequestParams } from '@opensearch-project/opensearch/lib/Transport.js'
import { diag } from '@opentelemetry/api'
import type { OpenSearchInstrumentationConfig } from './types'

export const serializeBody = (
  params: TransportRequestParams,
  config: Pick<OpenSearchInstrumentationConfig, 'dbStatementSerializer'>
): string | undefined => {
  if (!params.body || !params.path.endsWith('/_search')) return undefined
  if (typeof config.dbStatementSerializer !== 'function') return undefined
  try {
    return config.dbStatementSerializer(params)
  } catch (error) {
    diag.error('OpenSearch dbStatementSerializer failed', error)
    return undefined
  }
}
