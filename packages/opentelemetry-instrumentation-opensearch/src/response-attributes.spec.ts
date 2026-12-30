import {
  ATTR_DB_RESPONSE_STATUS_CODE,
  ATTR_SERVER_ADDRESS,
  ATTR_SERVER_PORT,
  ATTR_URL_FULL,
} from '@opentelemetry/semantic-conventions'
import { describe, expect, it } from 'vitest'
import { extractResponseAttributes } from './response-attributes'

const makeResponse = (overrides: Record<string, unknown> = {}) =>
  ({
    statusCode: 200,
    headers: {},
    warnings: null,
    meta: {
      request: { params: { path: '/my-index/_search' } },
      connection: { url: new URL('http://opensearch.local:9200') },
    },
    body: {
      took: 5,
      timed_out: false,
      _shards: { total: 3, successful: 3, failed: 0 },
      hits: { total: { value: 42, relation: 'eq' }, hits: [] },
    },
    ...overrides,
  }) as any

describe('extractResponseAttributes', () => {
  it('sets server.address from the connection url', () => {
    const attrs = extractResponseAttributes(makeResponse())
    expect(attrs[ATTR_SERVER_ADDRESS]).toBe('opensearch.local')
  })

  it('sets server.port from the connection url', () => {
    const attrs = extractResponseAttributes(makeResponse())
    expect(attrs[ATTR_SERVER_PORT]).toBe(9200)
  })

  it('omits server.port when url uses the default port', () => {
    const res = makeResponse({
      meta: {
        request: { params: { path: '/my-index/_search' } },
        connection: { url: new URL('http://opensearch.local') },
      },
    })
    const attrs = extractResponseAttributes(res)
    expect(attrs[ATTR_SERVER_PORT]).toBeUndefined()
  })

  it('sets db.response.status_code as a string', () => {
    const attrs = extractResponseAttributes(makeResponse())
    expect(attrs[ATTR_DB_RESPONSE_STATUS_CODE]).toBe('200')
  })

  it('sets url.full from the connection origin and request path', () => {
    const attrs = extractResponseAttributes(makeResponse())
    expect(attrs[ATTR_URL_FULL]).toBe(
      'http://opensearch.local:9200/my-index/_search'
    )
  })

  it('does not expose credentials in url.full', () => {
    const res = makeResponse({
      meta: {
        request: { params: { path: '/my-index/_search' } },
        connection: {
          url: new URL('http://user:pass@opensearch.local:9200'),
        },
      },
    })
    const attrs = extractResponseAttributes(res)
    expect(attrs[ATTR_URL_FULL]).toBe(
      'http://opensearch.local:9200/my-index/_search'
    )
    expect(attrs[ATTR_URL_FULL]).not.toContain('user')
    expect(attrs[ATTR_URL_FULL]).not.toContain('pass')
  })

  it('redacts sensitive query values from url.full', () => {
    const res = makeResponse({
      meta: {
        request: {
          params: { path: '/my-index/_search?sig=secret&size=20' },
        },
        connection: { url: new URL('http://opensearch.local:9200') },
      },
    })
    const attrs = extractResponseAttributes(res)
    expect(attrs[ATTR_URL_FULL]).toBe(
      'http://opensearch.local:9200/my-index/_search?sig=REDACTED&size=20'
    )
  })

  it('sets opensearch.took', () => {
    const attrs = extractResponseAttributes(makeResponse())
    expect(attrs['opensearch.took']).toBe(5)
  })

  it('sets opensearch.timed_out', () => {
    const attrs = extractResponseAttributes(makeResponse())
    expect(attrs['opensearch.timed_out']).toBe(false)
  })

  it('sets opensearch.shards.total', () => {
    const attrs = extractResponseAttributes(makeResponse())
    expect(attrs['opensearch.shards.total']).toBe(3)
  })

  it('sets opensearch.shards.successful', () => {
    const attrs = extractResponseAttributes(makeResponse())
    expect(attrs['opensearch.shards.successful']).toBe(3)
  })

  it('sets opensearch.shards.failed', () => {
    const attrs = extractResponseAttributes(makeResponse())
    expect(attrs['opensearch.shards.failed']).toBe(0)
  })

  it('sets opensearch.hits.total', () => {
    const attrs = extractResponseAttributes(makeResponse())
    expect(attrs['opensearch.hits.total']).toBe(42)
  })

  it('omits body-derived attributes when body is null', () => {
    const attrs = extractResponseAttributes(makeResponse({ body: null }))
    expect(attrs['opensearch.took']).toBeUndefined()
    expect(attrs['opensearch.hits.total']).toBeUndefined()
  })

  it('omits shard attributes when _shards is absent', () => {
    const res = makeResponse({
      body: {
        took: 1,
        timed_out: false,
        hits: { total: { value: 0 }, hits: [] },
      },
    })
    const attrs = extractResponseAttributes(res)
    expect(attrs['opensearch.shards.total']).toBeUndefined()
  })

  it('omits hits.total when the value is not a number', () => {
    const res = makeResponse({
      body: { took: 1, hits: { total: null, hits: [] } },
    })
    const attrs = extractResponseAttributes(res)
    expect(attrs['opensearch.hits.total']).toBeUndefined()
  })

  it('sets opensearch.shards.skipped when present', () => {
    const res = makeResponse({
      body: {
        took: 1,
        timed_out: false,
        _shards: { total: 5, successful: 3, failed: 0, skipped: 2 },
        hits: { total: { value: 0 }, hits: [] },
      },
    })
    const attrs = extractResponseAttributes(res)
    expect(attrs['opensearch.shards.skipped']).toBe(2)
  })

  it('omits opensearch.shards.skipped when absent', () => {
    const attrs = extractResponseAttributes(makeResponse())
    expect(attrs['opensearch.shards.skipped']).toBeUndefined()
  })

  it('sets opensearch.terminated_early when true', () => {
    const res = makeResponse({
      body: {
        took: 1,
        timed_out: false,
        terminated_early: true,
        _shards: { total: 3, successful: 3, failed: 0 },
        hits: { total: { value: 0 }, hits: [] },
      },
    })
    const attrs = extractResponseAttributes(res)
    expect(attrs['opensearch.terminated_early']).toBe(true)
  })

  it('omits opensearch.terminated_early when absent', () => {
    const attrs = extractResponseAttributes(makeResponse())
    expect(attrs['opensearch.terminated_early']).toBeUndefined()
  })

  it('sets opensearch.phase_took.* when present', () => {
    const res = makeResponse({
      body: {
        took: 10,
        timed_out: false,
        phase_took: {
          can_match: 1,
          dfs_pre_query: 2,
          dfs_query: 3,
          expand: 4,
          fetch: 5,
          query: 6,
        },
        _shards: { total: 3, successful: 3, failed: 0 },
        hits: { total: { value: 0 }, hits: [] },
      },
    })
    const attrs = extractResponseAttributes(res)
    expect(attrs['opensearch.phase_took.can_match']).toBe(1)
    expect(attrs['opensearch.phase_took.dfs_pre_query']).toBe(2)
    expect(attrs['opensearch.phase_took.dfs_query']).toBe(3)
    expect(attrs['opensearch.phase_took.expand']).toBe(4)
    expect(attrs['opensearch.phase_took.fetch']).toBe(5)
    expect(attrs['opensearch.phase_took.query']).toBe(6)
  })

  it('omits opensearch.phase_took.* when phase_took is absent', () => {
    const attrs = extractResponseAttributes(makeResponse())
    expect(attrs['opensearch.phase_took.query']).toBeUndefined()
  })

  it('omits body-derived attributes when the body is text, as from the cat APIs', () => {
    const attrs = extractResponseAttributes(
      makeResponse({ body: 'green open my-index' })
    )
    expect(attrs['opensearch.took']).toBeUndefined()
    expect(attrs['opensearch.hits.total']).toBeUndefined()
  })

  it('omits attributes whose values have unexpected types', () => {
    const res = makeResponse({
      body: {
        took: '5',
        timed_out: 'no',
        _shards: { total: '3', successful: 3, failed: 0 },
        hits: { total: { value: '42' } },
      },
    })
    const attrs = extractResponseAttributes(res)
    expect(attrs['opensearch.took']).toBeUndefined()
    expect(attrs['opensearch.timed_out']).toBeUndefined()
    expect(attrs['opensearch.shards.total']).toBeUndefined()
    expect(attrs['opensearch.shards.successful']).toBe(3)
    expect(attrs['opensearch.hits.total']).toBeUndefined()
  })
})
