import { Client } from '@opensearch-project/opensearch'
import { context, SpanKind, SpanStatusCode } from '@opentelemetry/api'
import { AsyncLocalStorageContextManager } from '@opentelemetry/context-async-hooks'
import { HttpInstrumentation } from '@opentelemetry/instrumentation-http'
import { UndiciInstrumentation } from '@opentelemetry/instrumentation-undici'
import {
  AggregationTemporality,
  MeterProvider,
  MetricReader,
  type MetricReaderOptions,
} from '@opentelemetry/sdk-metrics'
import {
  InMemorySpanExporter,
  SimpleSpanProcessor,
  TracerProvider,
} from '@opentelemetry/sdk-trace'
import {
  ATTR_DB_COLLECTION_NAME,
  ATTR_DB_OPERATION_NAME,
  ATTR_DB_QUERY_TEXT,
  ATTR_DB_RESPONSE_STATUS_CODE,
  ATTR_DB_SYSTEM_NAME,
  ATTR_ERROR_TYPE,
  ATTR_HTTP_REQUEST_METHOD,
  ATTR_SERVER_ADDRESS,
  ATTR_SERVER_PORT,
  ATTR_URL_FULL,
  METRIC_DB_CLIENT_OPERATION_DURATION,
} from '@opentelemetry/semantic-conventions'
import {
  OpenSearchContainer,
  type StartedOpenSearchContainer,
} from '@testcontainers/opensearch'
import { afterAll, beforeAll, describe, expect, it } from 'vitest'
import { OpenSearchInstrumentation } from './index'

class TestMetricReader extends MetricReader {
  constructor(options: MetricReaderOptions = {}) {
    super(options)
  }

  protected override async onForceFlush(): Promise<void> {}
  protected override async onShutdown(): Promise<void> {}
}

let container: StartedOpenSearchContainer
let client: Client
let exporter: InMemorySpanExporter
let provider: TracerProvider
let reader: TestMetricReader
let meterProvider: MeterProvider
let instrumentation: OpenSearchInstrumentation

context.setGlobalContextManager(new AsyncLocalStorageContextManager().enable())

beforeAll(async () => {
  container = await new OpenSearchContainer(
    process.env.OPENSEARCH_SERVER_IMAGE ??
      'opensearchproject/opensearch:3.9.0@sha256:3b55f6b6249cfdb92b52ee59adc8a266203ba9ef9f5d82544fad6f1af2f3609e'
  )
    .withSecurityEnabled(false)
    .withLabels({
      package: '@sebspark/opentelemetry-instrumentation-opensearch',
    })
    .start()

  exporter = new InMemorySpanExporter()
  provider = new TracerProvider({
    spanProcessors: [new SimpleSpanProcessor({ exporter })],
  })

  reader = new TestMetricReader({
    aggregationTemporalitySelector: () => AggregationTemporality.CUMULATIVE,
  })
  meterProvider = new MeterProvider({ readers: [reader] })

  instrumentation = new OpenSearchInstrumentation()
  instrumentation.setTracerProvider(provider)
  instrumentation.setMeterProvider(meterProvider)
  instrumentation.enable()

  client = new Client({ node: container.getHttpUrl() })
})

afterAll(async () => {
  await provider.shutdown()
  await meterProvider.shutdown()
  await container.stop()
})

describe('OpenSearchInstrumentation e2e', () => {
  const index = 'test_index'

  it('creates a CLIENT span for index creation', async () => {
    exporter.reset()
    await client.indices.create({ index })
    const span = exporter
      .getFinishedSpans()
      .find((s) => s.name === `indices.create ${index}`)
    expect(span).toBeDefined()
    expect(span!.kind).toBe(SpanKind.CLIENT)
    expect(span!.attributes).toMatchObject({
      [ATTR_DB_SYSTEM_NAME]: 'opensearch',
      [ATTR_DB_OPERATION_NAME]: 'indices.create',
      [ATTR_DB_COLLECTION_NAME]: index,
    })
  })

  it('creates a CLIENT span for document indexing', async () => {
    exporter.reset()
    const body = { name: 'Alice', age: 30 }
    await client.index({ index, body, refresh: true })
    const span = exporter
      .getFinishedSpans()
      .find((s) => s.name === `index ${index}`)
    expect(span).toBeDefined()
    expect(span!.attributes).toMatchObject({
      [ATTR_DB_SYSTEM_NAME]: 'opensearch',
      [ATTR_DB_OPERATION_NAME]: 'index',
      [ATTR_DB_COLLECTION_NAME]: index,
    })
    expect(span!.attributes[ATTR_DB_QUERY_TEXT]).toBeUndefined()
  })

  it('creates a CLIENT span for search with correct span name and attributes', async () => {
    exporter.reset()
    const body = { query: { match_all: {} } }
    await client.search({ index, body })
    const span = exporter
      .getFinishedSpans()
      .find((s) => s.name === `search ${index}`)
    expect(span).toBeDefined()
    expect(span!.kind).toBe(SpanKind.CLIENT)
    expect(span!.attributes).toMatchObject({
      [ATTR_DB_SYSTEM_NAME]: 'opensearch',
      [ATTR_DB_OPERATION_NAME]: 'search',
      [ATTR_DB_COLLECTION_NAME]: index,
    })
    expect(span!.attributes[ATTR_DB_QUERY_TEXT]).toBeUndefined()
  })

  it('omits db.query.text for a bodyless search', async () => {
    exporter.reset()
    await client.search({ index })
    const span = exporter
      .getFinishedSpans()
      .find((s) => s.name === `search ${index}`)
    expect(span).toBeDefined()
    expect(span!.attributes[ATTR_DB_QUERY_TEXT]).toBeUndefined()
  })

  it('records opensearch execution stats on the span', async () => {
    exporter.reset()
    await client.index({ index, body: { name: 'stats-doc' }, refresh: true })
    await client.search({ index, body: { query: { match_all: {} } } })
    const span = exporter
      .getFinishedSpans()
      .find((s) => s.name === `search ${index}`)
    expect(span!.attributes).toMatchObject({
      [ATTR_DB_RESPONSE_STATUS_CODE]: '200',
      [ATTR_HTTP_REQUEST_METHOD]: 'POST',
      'opensearch.timed_out': false,
      'opensearch.shards.failed': 0,
    })
    expect(span!.attributes[ATTR_URL_FULL]).toMatch(
      /\/test_index\/_search(\?.*)?$/
    )
    expect(span!.attributes['opensearch.took']).toBeGreaterThanOrEqual(0)
    expect(span!.attributes['opensearch.shards.total']).toBeGreaterThan(0)
    expect(span!.attributes['opensearch.shards.successful']).toBeGreaterThan(0)
    expect(span!.attributes['opensearch.hits.total']).toBeGreaterThan(0)
  })

  it('sets server.address and server.port on the span', async () => {
    exporter.reset()
    await client.search({ index, body: { query: { match_all: {} } } })
    const span = exporter
      .getFinishedSpans()
      .find((s) => s.name === `search ${index}`)
    expect(span!.attributes).toMatchObject({
      [ATTR_SERVER_ADDRESS]: container.getHost(),
      [ATTR_SERVER_PORT]: container.getMappedPort(9200),
    })
  })

  it('creates a CLIENT span for bulk with no index attribute', async () => {
    exporter.reset()
    await client.bulk({
      body: [{ index: { _index: index } }, { name: 'Bob', age: 25 }],
    })
    const span = exporter.getFinishedSpans().find((s) => s.name === 'bulk')
    expect(span).toBeDefined()
    expect(span!.attributes).toMatchObject({
      [ATTR_DB_OPERATION_NAME]: 'bulk',
      'db.operation.batch.size': 1,
    })
    expect(span!.attributes[ATTR_DB_COLLECTION_NAME]).toBeUndefined()
  })

  it('sets ERROR status and records exception on a failed request', async () => {
    exporter.reset()
    await expect(
      client.search({
        index: 'nonexistent_index',
        body: { query: { match_all: {} } },
      })
    ).rejects.toThrow()
    const span = exporter
      .getFinishedSpans()
      .find((s) => s.name === 'search nonexistent_index')
    expect(span).toBeDefined()
    expect(span!.status.code).toBe(SpanStatusCode.ERROR)
    expect(span!.events[0].name).toBe('exception')
    expect(span!.attributes).toMatchObject({
      [ATTR_ERROR_TYPE]: '404',
      [ATTR_DB_RESPONSE_STATUS_CODE]: '404',
      [ATTR_SERVER_ADDRESS]: container.getHost(),
      [ATTR_SERVER_PORT]: container.getMappedPort(9200),
      'network.peer.address': container.getHost(),
      'network.peer.port': container.getMappedPort(9200),
    })
    expect(span!.attributes[ATTR_URL_FULL]).toContain(
      '/nonexistent_index/_search'
    )
  })

  it('omits db.query.text when dbStatementSerializer is false', async () => {
    const localExporter = new InMemorySpanExporter()
    const localProvider = new TracerProvider({
      spanProcessors: [new SimpleSpanProcessor({ exporter: localExporter })],
    })
    const instrumentation = new OpenSearchInstrumentation({
      dbStatementSerializer: false,
    })
    instrumentation.setTracerProvider(localProvider)
    instrumentation.enable()

    const localClient = new Client({ node: container.getHttpUrl() })
    await localClient.search({ index, body: { query: { match_all: {} } } })

    const span = localExporter
      .getFinishedSpans()
      .find((s) => s.name === `search ${index}`)
    expect(span!.attributes[ATTR_DB_QUERY_TEXT]).toBeUndefined()

    instrumentation.disable()
    await localProvider.shutdown()
  })

  it('calls requestHook and attaches custom attributes', async () => {
    const localExporter = new InMemorySpanExporter()
    const localProvider = new TracerProvider({
      spanProcessors: [new SimpleSpanProcessor({ exporter: localExporter })],
    })
    const instrumentation = new OpenSearchInstrumentation({
      requestHook: (span, params) => {
        span.setAttribute('custom.method', params.method)
      },
    })
    instrumentation.setTracerProvider(localProvider)
    instrumentation.enable()

    const localClient = new Client({ node: container.getHttpUrl() })
    await localClient.search({ index, body: { query: { match_all: {} } } })

    const span = localExporter
      .getFinishedSpans()
      .find((s) => s.name === `search ${index}`)
    expect(span!.attributes['custom.method']).toBe('POST')

    instrumentation.disable()
    await localProvider.shutdown()
  })

  it('calls responseHook with the real response and allows setting custom attributes', async () => {
    const localExporter = new InMemorySpanExporter()
    const localProvider = new TracerProvider({
      spanProcessors: [new SimpleSpanProcessor({ exporter: localExporter })],
    })
    const instrumentation = new OpenSearchInstrumentation({
      responseHook: (span, response) => {
        if (response.statusCode != null)
          span.setAttribute('custom.status_code', response.statusCode)
      },
    })
    instrumentation.setTracerProvider(localProvider)
    instrumentation.enable()

    const localClient = new Client({ node: container.getHttpUrl() })
    await localClient.search({ index, body: { query: { match_all: {} } } })

    const span = localExporter
      .getFinishedSpans()
      .find((s) => s.name === `search ${index}`)
    expect(span!.attributes['custom.status_code']).toBe(200)

    instrumentation.disable()
    await localProvider.shutdown()
  })

  it('captures db.query.text when http instrumentation is registered alongside opensearch instrumentation', async () => {
    const localExporter = new InMemorySpanExporter()
    const localProvider = new TracerProvider({
      spanProcessors: [new SimpleSpanProcessor({ exporter: localExporter })],
    })

    const httpInstrumentation = new HttpInstrumentation()
    httpInstrumentation.setTracerProvider(localProvider)
    httpInstrumentation.enable()

    const undiciInstrumentation = new UndiciInstrumentation()
    undiciInstrumentation.setTracerProvider(localProvider)
    undiciInstrumentation.enable()

    const instrumentation = new OpenSearchInstrumentation({
      dbStatementSerializer: (params) => JSON.stringify(params.body),
    })
    instrumentation.setTracerProvider(localProvider)
    instrumentation.enable()

    const localClient = new Client({ node: container.getHttpUrl() })
    const body = { query: { match_all: {} } }
    await localClient.search({ index, body })

    const span = localExporter
      .getFinishedSpans()
      .find((s) => s.name === `search ${index}`)
    expect(span!.attributes[ATTR_DB_QUERY_TEXT]).toBe(JSON.stringify(body))

    httpInstrumentation.disable()
    undiciInstrumentation.disable()
    instrumentation.disable()
    await localProvider.shutdown()
  })

  it('maps cat.indices and its index parameter', async () => {
    exporter.reset()
    await client.cat.indices({ index })
    const span = exporter.getFinishedSpans().at(-1)
    expect(span?.name).toBe(`cat.indices ${index}`)
    expect(span?.attributes[ATTR_DB_OPERATION_NAME]).toBe('cat.indices')
    expect(span?.attributes['db.operation.parameter.index']).toBe(index)
  })

  it('maps cluster.health and its index parameter', async () => {
    exporter.reset()
    await client.cluster.health({ index })
    const span = exporter.getFinishedSpans().at(-1)
    expect(span?.name).toBe(`cluster.health ${index}`)
    expect(span?.attributes[ATTR_DB_OPERATION_NAME]).toBe('cluster.health')
    expect(span?.attributes['db.operation.parameter.index']).toBe(index)
  })

  it('maps document get and its id parameter', async () => {
    await client.index({ index, id: '123', body: { name: 'Alice' } })
    exporter.reset()
    await client.get({ index, id: '123' })
    const span = exporter.getFinishedSpans().at(-1)
    expect(span?.name).toBe(`get ${index}`)
    expect(span?.attributes[ATTR_DB_OPERATION_NAME]).toBe('get')
    expect(span?.attributes['db.operation.parameter.index']).toBe(index)
    expect(span?.attributes['db.operation.parameter.id']).toBe('123')
  })

  it('maps tasks.get and task_id even when the task does not exist', async () => {
    exporter.reset()
    await expect(
      client.transport.request({ method: 'GET', path: '/_tasks/missing-task' })
    ).rejects.toThrow()
    const span = exporter.getFinishedSpans().at(-1)
    expect(span?.attributes[ATTR_DB_OPERATION_NAME]).toBe('tasks.get')
    expect(span?.attributes['db.operation.parameter.task_id']).toBe(
      'missing-task'
    )
  })

  it('maps snapshot.create and its repository and snapshot parameters', async () => {
    exporter.reset()
    await expect(
      client.transport.request({
        method: 'PUT',
        path: '/_snapshot/missing-repo/missing-snap',
      })
    ).rejects.toThrow()
    const span = exporter.getFinishedSpans().at(-1)
    expect(span?.attributes[ATTR_DB_OPERATION_NAME]).toBe('snapshot.create')
    expect(span?.attributes['db.operation.parameter.repository']).toBe(
      'missing-repo'
    )
    expect(span?.attributes['db.operation.parameter.snapshot']).toBe(
      'missing-snap'
    )
  })

  it('records a multi-index search target', async () => {
    const secondIndex = 'second_test_index'
    await client.indices.create({ index: secondIndex })
    exporter.reset()
    await client.search({
      index: [index, secondIndex],
      body: { query: { match_all: {} } },
    })
    const target = `${index},${secondIndex}`
    const span = exporter.getFinishedSpans().at(-1)
    expect(span?.name).toBe(`search ${target}`)
    expect(span?.attributes[ATTR_DB_COLLECTION_NAME]).toBe(target)
    expect(span?.attributes['db.operation.parameter.index']).toBe(target)
  })

  it('exports duration metrics with attributes, schema, and standard buckets', async () => {
    const before = await reader.collect()
    const beforeValue = before.resourceMetrics.scopeMetrics[0]?.metrics
      .find(
        (metric) =>
          metric.descriptor.name === METRIC_DB_CLIENT_OPERATION_DURATION
      )
      ?.dataPoints.find(
        (point: any) => point.attributes[ATTR_DB_OPERATION_NAME] === 'search'
      )?.value
    const beforeCount =
      beforeValue && typeof beforeValue === 'object' && 'count' in beforeValue
        ? beforeValue.count
        : 0
    await client.search({ index, body: { query: { match_all: {} } } })
    const { resourceMetrics } = await reader.collect()
    const scope = resourceMetrics.scopeMetrics[0]
    const duration = scope.metrics.find(
      (metric) => metric.descriptor.name === METRIC_DB_CLIENT_OPERATION_DURATION
    ) as any
    expect(duration).toBeDefined()
    expect(scope.scope.schemaUrl).toBe(
      'https://opentelemetry.io/schemas/1.45.0'
    )
    expect(duration.descriptor.unit).toBe('s')
    const point = duration.dataPoints.find(
      (candidate: any) =>
        candidate.attributes[ATTR_DB_OPERATION_NAME] === 'search'
    )
    expect(point).toBeDefined()
    expect(point.value.count).toBe(beforeCount + 1)
    expect(point.value.sum).toBeGreaterThan(0)
    expect(point.attributes[ATTR_DB_OPERATION_NAME]).toBe('search')
    expect(point.attributes[ATTR_DB_RESPONSE_STATUS_CODE]).toBe('200')
    expect(point.value.buckets.boundaries).toEqual([
      0.001, 0.0025, 0.005, 0.01, 0.025, 0.05, 0.1, 0.25, 0.5, 1, 2.5, 5, 10,
    ])
  })

  it('exports response and error attributes on failed duration metrics', async () => {
    await expect(
      client.search({ index: 'missing_metric_index' })
    ).rejects.toThrow()
    const { resourceMetrics } = await reader.collect()
    const point = resourceMetrics.scopeMetrics[0].metrics
      .find(
        (metric) =>
          metric.descriptor.name === METRIC_DB_CLIENT_OPERATION_DURATION
      )
      ?.dataPoints.find(
        (candidate: any) => candidate.attributes[ATTR_ERROR_TYPE] === '404'
      )
    expect(point).toBeDefined()
    if (!point) throw new Error('Missing error duration metric')
    expect(point.attributes[ATTR_DB_RESPONSE_STATUS_CODE]).toBe('404')
    expect(point.attributes[ATTR_SERVER_ADDRESS]).toBe(container.getHost())
    expect(point.attributes[ATTR_SERVER_PORT]).toBe(
      container.getMappedPort(9200)
    )
  })

  it('records terminated_early for terminate_after queries', async () => {
    await client.index({ index, body: { name: 'Alice' }, refresh: true })
    exporter.reset()
    await client.search({
      index,
      body: { terminate_after: 1, query: { match_all: {} } },
    })
    const span = exporter
      .getFinishedSpans()
      .find((candidate) => candidate.name === `search ${index}`)
    expect(span?.attributes['opensearch.terminated_early']).toBe(true)
  })

  it('records phase timing for dfs_query_then_fetch searches', async () => {
    exporter.reset()
    await client.search({
      index,
      search_type: 'dfs_query_then_fetch',
      phase_took: true,
      body: { query: { match_all: {} } },
    })
    const span = exporter
      .getFinishedSpans()
      .find((candidate) => candidate.name === `search ${index}`)
    expect(span?.attributes['opensearch.phase_took.query']).toEqual(
      expect.any(Number)
    )
  })

  it('records skipped shards for routed searches', async () => {
    const routingIndex = 'routing_test_index'
    await client.indices.create({
      index: routingIndex,
      body: { settings: { number_of_shards: 2 } },
    })
    await client.index({
      index: routingIndex,
      routing: 'user-1',
      body: { name: 'Alice' },
      refresh: true,
    })
    exporter.reset()
    await client.search({
      index: routingIndex,
      routing: 'user-1',
      body: { query: { match_all: {} } },
    })
    const span = exporter
      .getFinishedSpans()
      .find((candidate) => candidate.name === `search ${routingIndex}`)
    expect(span?.attributes['opensearch.shards.skipped']).toEqual(
      expect.any(Number)
    )
  })

  it('records the real cluster name as db.namespace', async () => {
    exporter.reset()
    const response = await client.info()
    const span = exporter
      .getFinishedSpans()
      .find((candidate) => candidate.name === 'info')
    expect(span?.attributes['db.namespace']).toBe(response.body.cluster_name)
  })

  it('redacts sensitive URL values in real requests', async () => {
    exporter.reset()
    await expect(
      client.transport.request({
        method: 'POST',
        path: `/${index}/_search?sig=secret&size=20`,
        body: { query: { match_all: {} } },
      })
    ).rejects.toThrow()
    const span = exporter
      .getFinishedSpans()
      .find((candidate) => candidate.name === `search ${index}`)
    expect(span?.attributes[ATTR_URL_FULL]).toContain('sig=REDACTED&size=20')
    expect(span?.attributes[ATTR_URL_FULL]).not.toContain('secret')
  })

  it('stops and restarts telemetry on disable and enable', async () => {
    exporter.reset()
    try {
      instrumentation.disable()
      await client.search({ index })
      expect(exporter.getFinishedSpans()).toHaveLength(0)

      instrumentation.enable()
      await client.search({ index })
      expect(exporter.getFinishedSpans()).toHaveLength(1)
    } finally {
      instrumentation.enable()
    }
  })

  it('preserves the real response and ends the span when requestHook throws', async () => {
    const localExporter = new InMemorySpanExporter()
    const localProvider = new TracerProvider({
      spanProcessors: [new SimpleSpanProcessor({ exporter: localExporter })],
    })
    const instrumentation = new OpenSearchInstrumentation({
      requestHook: () => {
        throw new Error('request hook failed')
      },
    })
    instrumentation.setTracerProvider(localProvider)
    instrumentation.enable()

    try {
      const localClient = new Client({ node: container.getHttpUrl() })
      const response = await localClient.search({ index })
      expect(response.statusCode).toBe(200)
      expect(localExporter.getFinishedSpans()[0].ended).toBe(true)
    } finally {
      instrumentation.disable()
      await localProvider.shutdown()
    }
  })

  it('preserves the real response and ends the span when responseHook throws', async () => {
    const localExporter = new InMemorySpanExporter()
    const localProvider = new TracerProvider({
      spanProcessors: [new SimpleSpanProcessor({ exporter: localExporter })],
    })
    const instrumentation = new OpenSearchInstrumentation({
      responseHook: () => {
        throw new Error('response hook failed')
      },
    })
    instrumentation.setTracerProvider(localProvider)
    instrumentation.enable()

    try {
      const localClient = new Client({ node: container.getHttpUrl() })
      const response = await localClient.search({ index })
      expect(response.statusCode).toBe(200)
      expect(localExporter.getFinishedSpans()[0].ended).toBe(true)
    } finally {
      instrumentation.disable()
      await localProvider.shutdown()
    }
  })

  it.each(['circular', 'bigint'])(
    'preserves native serialization errors and ends the span for %s bodies',
    async (kind) => {
      const localExporter = new InMemorySpanExporter()
      const localProvider = new TracerProvider({
        spanProcessors: [new SimpleSpanProcessor({ exporter: localExporter })],
      })
      const instrumentation = new OpenSearchInstrumentation({
        dbStatementSerializer: (params) => JSON.stringify(params.body),
      })
      instrumentation.setTracerProvider(localProvider)
      instrumentation.enable()

      try {
        const body: any = { query: {} }
        if (kind === 'circular') body.self = body
        else body.id = 1n
        const localClient = new Client({ node: container.getHttpUrl() })
        await expect(localClient.search({ index, body })).rejects.toThrow()
        expect(localExporter.getFinishedSpans()[0].ended).toBe(true)
      } finally {
        instrumentation.disable()
        await localProvider.shutdown()
      }
    }
  )

  it('preserves native errors and ends the span for malformed paths', async () => {
    exporter.reset()
    await expect(
      client.transport.request({ method: 'GET', path: '/bad%' })
    ).rejects.toThrow()
    const span = exporter
      .getFinishedSpans()
      .find((candidate) => candidate.name === '/bad%')
    expect(span?.ended).toBe(true)
    expect(span?.status.code).toBe(SpanStatusCode.ERROR)
  })

  it('supports callback-style success and error responses', async () => {
    exporter.reset()
    const status = await new Promise<number>((resolve, reject) => {
      client.transport.request(
        {
          method: 'POST',
          path: `/${index}/_search`,
          body: { query: { match_all: {} } },
        },
        undefined,
        (error: any, response: any) =>
          error ? reject(error) : resolve(response.statusCode)
      )
    })
    expect(status).toBe(200)

    const errorStatus = await new Promise<number>((resolve) => {
      client.transport.request(
        {
          method: 'POST',
          path: '/missing_callback_index/_search',
          body: { query: { match_all: {} } },
        },
        undefined,
        (error: any) => resolve(error.statusCode)
      )
    })
    expect(errorStatus).toBe(404)
    expect(exporter.getFinishedSpans()).toHaveLength(2)
    expect(exporter.getFinishedSpans().every((span) => span.ended)).toBe(true)
  })

  it('ends the span when a request is aborted', async () => {
    exporter.reset()
    const request = client.transport.request({
      method: 'POST',
      path: `/${index}/_search`,
      body: { query: { match_all: {} } },
    })
    request.abort()
    await expect(request).rejects.toThrow()
    const span = exporter
      .getFinishedSpans()
      .find((candidate) => candidate.name === `search ${index}`)
    expect(span?.ended).toBe(true)
  })

  it('creates one logical span across retries and records configured and selected endpoints', async () => {
    const retryClient = new Client({
      nodes: ['http://unavailable.invalid:1', container.getHttpUrl()],
      maxRetries: 1,
    })
    exporter.reset()
    await retryClient.search({ index })
    const spans = exporter
      .getFinishedSpans()
      .filter((candidate) => candidate.name === `search ${index}`)
    expect(spans).toHaveLength(1)
    expect(spans[0].attributes[ATTR_SERVER_ADDRESS]).toBe(
      `unavailable.invalid,${container.getHost()}`
    )
    expect(spans[0].attributes[ATTR_SERVER_PORT]).toBeUndefined()
    expect(spans[0].attributes['network.peer.address']).toBe(
      container.getHost()
    )
    expect(spans[0].attributes['network.peer.port']).toBe(
      container.getMappedPort(9200)
    )
  })

  it('redacts sensitive query fields with a custom serializer', async () => {
    const localExporter = new InMemorySpanExporter()
    const localProvider = new TracerProvider({
      spanProcessors: [new SimpleSpanProcessor({ exporter: localExporter })],
    })
    const instrumentation = new OpenSearchInstrumentation({
      dbStatementSerializer: (params) => {
        const body = structuredClone(params.body as any)
        body.query.match.name = '[redacted]'
        return JSON.stringify(body)
      },
    })
    instrumentation.setTracerProvider(localProvider)
    instrumentation.enable()

    try {
      const localClient = new Client({ node: container.getHttpUrl() })
      await localClient.search({
        index,
        body: { query: { match: { name: 'secret' } } },
      })
      const span = localExporter
        .getFinishedSpans()
        .find((candidate) => candidate.name === `search ${index}`)
      expect(span?.attributes[ATTR_DB_QUERY_TEXT]).toContain(
        '"name":"[redacted]"'
      )
      expect(span?.attributes[ATTR_DB_QUERY_TEXT]).not.toContain('secret')
    } finally {
      instrumentation.disable()
      await localProvider.shutdown()
    }
  })

  it('records the real client library version when configured', async () => {
    const localExporter = new InMemorySpanExporter()
    const localProvider = new TracerProvider({
      spanProcessors: [new SimpleSpanProcessor({ exporter: localExporter })],
    })
    const instrumentation = new OpenSearchInstrumentation({
      moduleVersionAttributeName: 'opensearch.client.version',
    })
    instrumentation.setTracerProvider(localProvider)
    instrumentation.enable()

    try {
      const localClient = new Client({ node: container.getHttpUrl() })
      await localClient.search({ index })
      const span = localExporter
        .getFinishedSpans()
        .find((candidate) => candidate.name === `search ${index}`)
      expect(span?.attributes['opensearch.client.version']).toMatch(
        /^\d+\.\d+\.\d+$/
      )
    } finally {
      instrumentation.disable()
      await localProvider.shutdown()
    }
  })

  it('does no work when constructed with enabled false', async () => {
    const localExporter = new InMemorySpanExporter()
    const localProvider = new TracerProvider({
      spanProcessors: [new SimpleSpanProcessor({ exporter: localExporter })],
    })
    const instrumentation = new OpenSearchInstrumentation({ enabled: false })
    instrumentation.setTracerProvider(localProvider)

    try {
      const localClient = new Client({ node: container.getHttpUrl() })
      const response = await localClient.search({ index })
      expect(response.statusCode).toBe(200)
      expect(localExporter.getFinishedSpans()).toHaveLength(0)
    } finally {
      instrumentation.disable()
      await localProvider.shutdown()
    }
  })

  it('captures raw queries for multi-search and search-template requests', async () => {
    const localExporter = new InMemorySpanExporter()
    const localProvider = new TracerProvider({
      spanProcessors: [new SimpleSpanProcessor({ exporter: localExporter })],
    })
    const instrumentation = new OpenSearchInstrumentation({
      dbStatementSerializer: (params) =>
        typeof params.body === 'string'
          ? params.body
          : JSON.stringify(params.body),
    })
    instrumentation.setTracerProvider(localProvider)
    instrumentation.enable()

    try {
      const localClient = new Client({ node: container.getHttpUrl() })
      await localClient.msearch({
        body: [{ index }, { query: { match_all: {} } }],
      })
      await localClient.searchTemplate({
        index,
        body: { source: JSON.stringify({ query: { match_all: {} } }) },
      })
      const operations = localExporter
        .getFinishedSpans()
        .map((span) => span.attributes[ATTR_DB_OPERATION_NAME])
      expect(operations).toContain('msearch')
      expect(operations).toContain('search_template')
      for (const span of localExporter.getFinishedSpans()) {
        expect(span.attributes[ATTR_DB_QUERY_TEXT]).toBeDefined()
      }
    } finally {
      instrumentation.disable()
      await localProvider.shutdown()
    }
  })

  it('instrumentation does not break opensearch responses — indexed document is returned by search', async () => {
    const functionalIndex = 'functional_test_index'
    await client.indices.create({ index: functionalIndex })
    const doc = { title: 'hello world', value: 42 }
    await client.index({ index: functionalIndex, body: doc, refresh: true })

    const result = await client.search({
      index: functionalIndex,
      body: { query: { match: { title: 'hello world' } } },
    })

    expect(result.statusCode).toBe(200)
    const hits = result.body.hits.hits as unknown as Array<{
      _source: typeof doc
    }>
    expect(hits).toHaveLength(1)
    expect(hits[0]._source).toMatchObject(doc)
  })
})
