import { ENDPOINTS } from './endpoints.generated'

const SEARCH_OPERATIONS = new Set([
  'search',
  'msearch',
  'search_template',
  'msearch_template',
  'render_search_template',
  'asynchronous_search.search',
  'terms_enum',
  'eql.search',
])

const ROUTES = ENDPOINTS.map((endpoint) => ({
  ...endpoint,
  segments: endpoint.route.split('/').filter(Boolean),
}))

const decode = (segment: string) => decodeURIComponent(segment)

export const isSearchOperation = (operation?: string) =>
  operation !== undefined && SEARCH_OPERATIONS.has(operation)

export const parsePath = (
  path: string,
  method?: string
): {
  index?: string
  operation?: string
  parameters?: Record<string, string>
} => {
  const pathname = path.split('?')[0]
  const pathSegments = pathname.split('/').filter(Boolean)
  const candidates: Array<{
    operation: string
    parameters: Record<string, string>
    staticSegments: number
  }> = []

  for (const route of ROUTES) {
    if (method && route.method !== method.toUpperCase()) continue
    if (route.segments.length !== pathSegments.length) continue

    const parameters: Record<string, string> = {}
    let staticSegments = 0
    let matched = true

    for (let i = 0; i < route.segments.length; i++) {
      const routeSegment = route.segments[i]
      const pathSegment = pathSegments[i]
      if (routeSegment.startsWith('{')) {
        try {
          parameters[routeSegment.slice(1, -1)] = decode(pathSegment)
        } catch {
          matched = false
          break
        }
      } else if (routeSegment === pathSegment) {
        staticSegments++
      } else {
        matched = false
        break
      }
    }

    if (matched)
      candidates.push({
        operation: route.operation,
        parameters,
        staticSegments,
      })
  }

  if (candidates.length === 0) return {}
  const staticSegments = Math.max(
    ...candidates.map((candidate) => candidate.staticSegments)
  )
  const mostSpecific = candidates.filter(
    (candidate) => candidate.staticSegments === staticSegments
  )
  const operation = mostSpecific[0].operation
  if (mostSpecific.some((candidate) => candidate.operation !== operation)) {
    return {}
  }

  const { index, ...parameters } = mostSpecific[0].parameters
  return {
    index,
    operation,
    ...(Object.keys(parameters).length > 0 && { parameters }),
  }
}
