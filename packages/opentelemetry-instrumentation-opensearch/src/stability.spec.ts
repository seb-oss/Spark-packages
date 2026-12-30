import Transport from '@opensearch-project/opensearch/lib/Transport.js'
import { context, trace } from '@opentelemetry/api'
import { AsyncLocalStorageContextManager } from '@opentelemetry/context-async-hooks'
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
  ATTR_ERROR_TYPE,
  ATTR_SERVER_ADDRESS,
  ATTR_SERVER_PORT,
  ATTR_URL_FULL,
  METRIC_DB_CLIENT_OPERATION_DURATION,
} from '@opentelemetry/semantic-conventions'
import { afterEach, describe, expect, it, vi } from 'vitest'
import pkg from '../package.json' with { type: 'json' }
import {
  OpenSearchInstrumentation,
  type OpenSearchInstrumentationConfig,
} from './index'

context.setGlobalContextManager(new AsyncLocalStorageContextManager().enable())

class TestMetricReader extends MetricReader {
  constructor(options: MetricReaderOptions = {}) {
    super(options)
  }

  protected override async onForceFlush(): Promise<void> {}
  protected override async onShutdown(): Promise<void> {}
}

const makeResponse = (statusCode = 200): any => ({
  body: { hits: { hits: [] } },
  statusCode,
  headers: {},
  warnings: null,
  meta: {
    request: { params: { path: '/my_index/_search' } },
    connection: { url: new URL('http://selected.local:9200') },
  },
})

const teardowns: Array<() => Promise<void>> = []

const setup = (
  config: OpenSearchInstrumentationConfig = {},
  { enable = true } = {}
) => {
  const exporter = new InMemorySpanExporter()
  const provider = new TracerProvider({
    spanProcessors: [new SimpleSpanProcessor({ exporter })],
  })
  const reader = new TestMetricReader({
    aggregationTemporalitySelector: () => AggregationTemporality.CUMULATIVE,
  })
  const meterProvider = new MeterProvider({ readers: [reader] })
  const response = makeResponse()
  const original = vi.fn().mockResolvedValue(response)
  Transport.prototype.request = original

  const instrumentation = new OpenSearchInstrumentation(config)
  instrumentation.setTracerProvider(provider)
  instrumentation.setMeterProvider(meterProvider)
  if (enable) instrumentation.enable()

  const connectionPool = {
    connections: [
      { id: 'configured', url: new URL('http://configured.local:9200') },
    ],
  }
  const transport = new (Transport as any)({ connectionPool })
  const teardown = async () => {
    instrumentation.disable()
    await provider.shutdown()
    await meterProvider.shutdown()
  }
  teardowns.push(teardown)

  return {
    transport,
    exporter,
    reader,
    original,
    response,
    meterProvider,
  }
}

const finishedSpan = (exporter: InMemorySpanExporter) =>
  exporter.getFinishedSpans()[0]

const durationPoint = async (reader: TestMetricReader) => {
  const { resourceMetrics } = await reader.collect()
  const duration = resourceMetrics.scopeMetrics
    .flatMap((scope) => scope.metrics)
    .find(
      (metric) => metric.descriptor.name === METRIC_DB_CLIENT_OPERATION_DURATION
    )
  expect(
    duration,
    'db.client.operation.duration must be exported'
  ).toBeDefined()
  return (duration as any).dataPoints[0]
}

afterEach(async () => {
  for (const teardown of teardowns.splice(0).reverse()) await teardown()
  vi.restoreAllMocks()
  vi.useRealTimers()
})

describe('1.0 query capture contract', () => {
  it.each(['/my_index/_doc', '/_bulk'])(
    'does not capture a non-search body for %s when raw search capture is enabled',
    async (path) => {
      const serializer = vi.fn(() => 'raw query')
      const { transport, exporter, original } = setup({
        dbStatementSerializer: serializer,
      })

      await transport.request({
        method: 'POST',
        path,
        body: { secret: 'do not capture' },
      })

      expect(
        finishedSpan(exporter).attributes[ATTR_DB_QUERY_TEXT]
      ).toBeUndefined()
      expect(serializer).not.toHaveBeenCalled()
      expect(original).toHaveBeenCalledOnce()
    }
  )
})

describe('1.0 endpoint contract', () => {
  it.each([
    { path: '/_cat/indices', operation: 'cat.indices' },
    { path: '/_cluster/health', operation: 'cluster.health' },
  ])(
    'uses the schema endpoint identifier for $path',
    async ({ path, operation }) => {
      const { transport, exporter } = setup()

      await transport.request({ method: 'GET', path })

      const span = finishedSpan(exporter)
      expect(span.attributes[ATTR_DB_OPERATION_NAME]).toBe(operation)
      expect(span.name).toBe(operation)
    }
  )

  it.each([
    {
      method: 'GET',
      path: '/my_index/_doc/123',
      operation: 'get',
      parameters: { index: 'my_index', id: '123' },
    },
    {
      method: 'GET',
      path: '/_tasks/task-1',
      operation: 'tasks.get',
      parameters: { task_id: 'task-1' },
    },
    {
      method: 'PUT',
      path: '/_snapshot/repo/snap',
      operation: 'snapshot.create',
      parameters: { repository: 'repo', snapshot: 'snap' },
    },
  ])(
    'maps the operation and every path parameter for $path',
    async ({ method, path, operation, parameters }) => {
      const { transport, exporter } = setup()

      await transport.request({ method, path })

      const attributes = finishedSpan(exporter).attributes
      expect(attributes[ATTR_DB_OPERATION_NAME]).toBe(operation)
      for (const [key, value] of Object.entries(parameters)) {
        expect(attributes[`db.operation.parameter.${key}`]).toBe(value)
      }
    }
  )

  it('preserves a comma-separated multi-index target', async () => {
    const { transport, exporter } = setup()

    await transport.request({
      method: 'POST',
      path: '/one,two/_search',
    })

    const attributes = finishedSpan(exporter).attributes
    expect(attributes[ATTR_DB_COLLECTION_NAME]).toBe('one,two')
    expect(attributes['db.operation.parameter.index']).toBe('one,two')
  })

  it('records the number of operations in a bulk request', async () => {
    const { transport, exporter } = setup()

    await transport.request({
      method: 'POST',
      path: '/_bulk',
      body: [
        { index: { _index: 'my_index' } },
        { name: 'Alice' },
        { index: { _index: 'my_index' } },
        { name: 'Bob' },
      ],
    })

    expect(finishedSpan(exporter).attributes['db.operation.batch.size']).toBe(2)
  })

  it('captures an available OpenSearch cluster name as db.namespace', async () => {
    const { transport, exporter, original, response } = setup()
    response.body = { cluster_name: 'cluster-a' }
    original.mockResolvedValue(response)

    await transport.request({ method: 'GET', path: '/' })

    expect(finishedSpan(exporter).attributes['db.namespace']).toBe('cluster-a')
  })
})

describe('1.0 non-invasive instrumentation contract', () => {
  it.each(['circular', 'bigint'])(
    'preserves the client result when a custom serializer fails for %s input',
    async (kind) => {
      const body: any = { query: {} }
      if (kind === 'circular') body.self = body
      else body.id = 1n
      const { transport, exporter, original, response } = setup({
        dbStatementSerializer: (params) => JSON.stringify(params.body),
      })

      await expect(
        transport.request({ method: 'POST', path: '/my_index/_search', body })
      ).resolves.toBe(response)

      expect(original).toHaveBeenCalledOnce()
      expect(finishedSpan(exporter).ended).toBe(true)
    }
  )

  it('preserves the client result for a malformed encoded path', async () => {
    const { transport, exporter, original, response } = setup()

    await expect(
      transport.request({ method: 'GET', path: '/bad%' })
    ).resolves.toBe(response)

    expect(original).toHaveBeenCalledOnce()
    expect(finishedSpan(exporter).ended).toBe(true)
  })

  it('preserves the client result and ends the span when requestHook throws', async () => {
    const { transport, exporter, original, response } = setup({
      requestHook: () => {
        throw new Error('request hook failed')
      },
    })

    await expect(
      transport.request({ method: 'POST', path: '/my_index/_search' })
    ).resolves.toBe(response)

    expect(original).toHaveBeenCalledOnce()
    expect(finishedSpan(exporter).ended).toBe(true)
  })

  it('preserves the client result and ends the span when responseHook throws', async () => {
    const { transport, exporter, original, response } = setup({
      responseHook: () => {
        throw new Error('response hook failed')
      },
    })

    await expect(
      transport.request({ method: 'POST', path: '/my_index/_search' })
    ).resolves.toBe(response)

    expect(original).toHaveBeenCalledOnce()
    expect(finishedSpan(exporter).ended).toBe(true)
  })

  it('preserves the client result and ends the span when metric recording throws', async () => {
    const { transport, exporter, original, response, meterProvider } = setup()
    const meter = meterProvider.getMeter(pkg.name, pkg.version)
    vi.spyOn(meter, 'createHistogram').mockReturnValue({
      record: () => {
        throw new Error('metric recording failed')
      },
    } as any)

    await expect(
      transport.request({ method: 'POST', path: '/my_index/_search' })
    ).resolves.toBe(response)

    expect(original).toHaveBeenCalledOnce()
    expect(finishedSpan(exporter).ended).toBe(true)
  })

  it('preserves the client result when response metadata is malformed', async () => {
    const { transport, exporter, original, response } = setup()
    response.meta.connection.url = 'not a URL'
    original.mockResolvedValue(response)

    await expect(
      transport.request({ method: 'POST', path: '/my_index/_search' })
    ).resolves.toBe(response)

    expect(original).toHaveBeenCalledOnce()
    expect(finishedSpan(exporter).ended).toBe(true)
  })
})

describe('1.0 response and network contract', () => {
  it('sets required url.full before invoking the client', async () => {
    const { transport, original } = setup()
    let attributes: Record<string, unknown> | undefined
    original.mockImplementation(async () => {
      attributes = {
        ...(trace.getSpan(context.active()) as any)?.attributes,
      }
      return makeResponse()
    })

    await transport.request({ method: 'POST', path: '/my_index/_search' })

    expect(attributes?.[ATTR_URL_FULL]).toBe(
      'http://configured.local:9200/my_index/_search'
    )
  })

  it('uses the configured server and records the selected node as network.peer', async () => {
    const { transport, exporter } = setup()

    await transport.request({ method: 'POST', path: '/my_index/_search' })

    const attributes = finishedSpan(exporter).attributes
    expect(attributes[ATTR_SERVER_ADDRESS]).toBe('configured.local')
    expect(attributes[ATTR_SERVER_PORT]).toBe(9200)
    expect(attributes['network.peer.address']).toBe('selected.local')
    expect(attributes['network.peer.port']).toBe(9200)
  })

  it('records all available response attributes on spans and metrics after an HTTP error', async () => {
    const { transport, exporter, reader, original, response } = setup()
    response.statusCode = 404
    const error = Object.assign(new Error('not found'), {
      statusCode: 404,
      meta: response,
    })
    original.mockRejectedValue(error)

    await expect(
      transport.request({ method: 'POST', path: '/my_index/_search' })
    ).rejects.toBe(error)

    const attributes = finishedSpan(exporter).attributes
    expect(attributes[ATTR_ERROR_TYPE]).toBe('404')
    expect(attributes[ATTR_DB_RESPONSE_STATUS_CODE]).toBe('404')
    expect(attributes[ATTR_URL_FULL]).toBe(
      'http://selected.local:9200/my_index/_search'
    )
    expect(attributes[ATTR_SERVER_ADDRESS]).toBe('configured.local')
    expect(attributes['network.peer.address']).toBe('selected.local')

    const point = await durationPoint(reader)
    expect(point.attributes[ATTR_ERROR_TYPE]).toBe('404')
    expect(point.attributes[ATTR_DB_RESPONSE_STATUS_CODE]).toBe('404')
    expect(point.attributes[ATTR_SERVER_ADDRESS]).toBe('configured.local')
    expect(point.attributes[ATTR_SERVER_PORT]).toBe(9200)
  })
})

describe('1.0 metric and schema contract', () => {
  it('uses monotonic duration matching the span when the wall clock moves backwards', async () => {
    vi.useFakeTimers()
    vi.setSystemTime(10_000)
    const { transport, exporter, reader, original, response } = setup()
    original.mockImplementation(async () => {
      vi.setSystemTime(0)
      return response
    })

    await transport.request({ method: 'POST', path: '/my_index/_search' })

    const point = await durationPoint(reader)
    const duration = finishedSpan(exporter).duration
    const spanSeconds = duration[0] + duration[1] / 1_000_000_000
    expect(point.value.sum).toBeGreaterThanOrEqual(0)
    expect(point.value.sum).toBeCloseTo(spanSeconds, 6)
  })

  it('uses the recommended database operation bucket boundaries', async () => {
    const { transport, reader } = setup()

    await transport.request({ method: 'POST', path: '/my_index/_search' })

    const point = await durationPoint(reader)
    expect(point.value.buckets.boundaries).toEqual([
      0.001, 0.0025, 0.005, 0.01, 0.025, 0.05, 0.1, 0.25, 0.5, 1, 2.5, 5, 10,
    ])
  })

  it('emits the semantic-convention schema URL with the span', async () => {
    const { transport, exporter } = setup()

    await transport.request({ method: 'POST', path: '/my_index/_search' })

    const span: any = finishedSpan(exporter)
    const scope = span.instrumentationLibrary ?? span.instrumentationScope
    expect(scope.schemaUrl).toMatch(
      /^https:\/\/opentelemetry\.io\/schemas\/\d+\.\d+\.\d+$/
    )
  })
})

describe('1.0 lifecycle contract', () => {
  it('does no work when disabled', async () => {
    const { transport, exporter, reader, original, response } = setup(
      { enabled: false },
      { enable: false }
    )

    await expect(
      transport.request({ method: 'POST', path: '/my_index/_search' })
    ).resolves.toBe(response)

    expect(original).toHaveBeenCalledOnce()
    expect(exporter.getFinishedSpans()).toHaveLength(0)
    const { resourceMetrics } = await reader.collect()
    expect(resourceMetrics.scopeMetrics).toHaveLength(0)
  })
})
