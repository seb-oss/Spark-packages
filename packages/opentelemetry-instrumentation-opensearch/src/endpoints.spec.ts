import { describe, expect, it } from 'vitest'
import { ENDPOINTS } from './endpoints.generated'
import { parsePath } from './parse-path'

describe('generated OpenSearch endpoint metadata', () => {
  it('resolves every generated route, operation, and path parameter', () => {
    for (const endpoint of ENDPOINTS) {
      const parameters = Object.fromEntries(
        [...endpoint.route.matchAll(/\{([^}]+)\}/g)].map((match) => [
          match[1],
          match[1] === 'index' ? 'sample-index' : `sample-${match[1]}`,
        ])
      )
      const path = endpoint.route.replace(
        /\{([^}]+)\}/g,
        (_, key: string) => parameters[key]
      )
      const parsed = parsePath(path, endpoint.method)
      const { index, ...additionalParameters } = parameters

      expect(
        parsed,
        `${endpoint.method} ${endpoint.route} should resolve ${endpoint.operation}`
      ).toEqual({
        ...(index !== undefined && { index }),
        operation: endpoint.operation,
        ...(Object.keys(additionalParameters).length > 0 && {
          parameters: additionalParameters,
        }),
      })
    }
  })
})
