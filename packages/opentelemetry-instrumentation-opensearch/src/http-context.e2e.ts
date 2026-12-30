import type { Client } from '@opensearch-project/opensearch'
import { context } from '@opentelemetry/api'
import { AsyncLocalStorageContextManager } from '@opentelemetry/context-async-hooks'
import { HttpInstrumentation } from '@opentelemetry/instrumentation-http'
import { UndiciInstrumentation } from '@opentelemetry/instrumentation-undici'
import {
  InMemorySpanExporter,
  SimpleSpanProcessor,
  TracerProvider,
} from '@opentelemetry/sdk-trace'
import {
  OpenSearchContainer,
  type StartedOpenSearchContainer,
} from '@testcontainers/opensearch'
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest'
import { OpenSearchInstrumentation } from './index'

let container: StartedOpenSearchContainer
let client: Client
let exporter: InMemorySpanExporter
let provider: TracerProvider
let httpInstrumentation: HttpInstrumentation
let undiciInstrumentation: UndiciInstrumentation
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

  httpInstrumentation = new HttpInstrumentation()
  httpInstrumentation.setTracerProvider(provider)
  httpInstrumentation.enable()
  undiciInstrumentation = new UndiciInstrumentation()
  undiciInstrumentation.setTracerProvider(provider)
  undiciInstrumentation.enable()
  instrumentation = new OpenSearchInstrumentation()
  instrumentation.setTracerProvider(provider)
  instrumentation.enable()

  const OpenSearchClient = await import('@opensearch-project/opensearch')
  client = new OpenSearchClient.Client({ node: container.getHttpUrl() })
  await client.indices.create({ index: 'http_context_index' })
})

afterAll(async () => {
  instrumentation.disable()
  httpInstrumentation.disable()
  undiciInstrumentation.disable()
  await provider.shutdown()
  await container.stop()
})

beforeEach(() => exporter.reset())

describe('OpenSearch HTTP context e2e', () => {
  it('parents real HTTP spans under the OpenSearch span by default', async () => {
    await client.search({ index: 'http_context_index' })
    const spans = exporter.getFinishedSpans()
    const dbSpan = spans.find(
      (candidate) => candidate.name === 'search http_context_index'
    )!
    const httpSpans = spans.filter((candidate) =>
      /http|undici/.test(candidate.instrumentationScope.name)
    )
    expect(httpSpans.length).toBeGreaterThan(0)
    for (const span of httpSpans) {
      expect(span.parentSpanContext?.spanId).toBe(dbSpan.spanContext().spanId)
    }
  })

  it('suppresses real HTTP child spans when configured', async () => {
    instrumentation.disable()
    instrumentation = new OpenSearchInstrumentation({
      suppressInternalInstrumentation: true,
    })
    instrumentation.setTracerProvider(provider)
    instrumentation.enable()

    await client.search({ index: 'http_context_index' })
    const httpSpans = exporter
      .getFinishedSpans()
      .filter((candidate) =>
        /http|undici/.test(candidate.instrumentationScope.name)
      )
    expect(httpSpans).toHaveLength(0)
  })
})
