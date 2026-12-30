import type { TransportRequestParams } from '@opensearch-project/opensearch/lib/Transport.js'

const ACTIONS = new Set(['index', 'create', 'update', 'delete'])

const isAction = (value: unknown) =>
  typeof value === 'object' &&
  value !== null &&
  Object.keys(value).some((key) => ACTIONS.has(key))

export const getBulkOperationCount = (
  params: TransportRequestParams
): number | undefined => {
  const body = params.body ?? params.bulkBody
  if (Array.isArray(body)) return body.filter(isAction).length
  if (typeof body !== 'string') return undefined

  try {
    return body
      .split('\n')
      .filter((line) => line.trim().length > 0)
      .map((line) => JSON.parse(line))
      .filter(isAction).length
  } catch {
    return undefined
  }
}
