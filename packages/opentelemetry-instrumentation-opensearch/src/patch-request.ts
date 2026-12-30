import type Transport from '@opensearch-project/opensearch/lib/Transport.js'
import type {
  ApiError,
  ApiResponse,
  TransportRequestCallback,
  TransportRequestOptions,
  TransportRequestParams,
  TransportRequestPromise,
} from '@opensearch-project/opensearch/lib/Transport.js'
import {
  type Attributes,
  context,
  diag,
  type Histogram,
  type Meter,
  type Span,
  SpanKind,
  SpanStatusCode,
  type Tracer,
  trace,
} from '@opentelemetry/api'
import { suppressTracing } from '@opentelemetry/core'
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
import { getBulkOperationCount } from './bulk'
import { parsePath } from './parse-path'
import { extractResponseAttributes } from './response-attributes'
import { serializeBody } from './serialize-body'
import type { OpenSearchInstrumentationConfig } from './types'
import { buildFullUrl } from './url'

export type OriginalRequest = Transport['request']

const DB_OPERATION_PARAMETER_INDEX = 'db.operation.parameter.index'

interface ErrorWithStatusCode {
  statusCode: number
}

const hasStatusCode = (err: unknown): err is ErrorWithStatusCode => {
  if (typeof err !== 'object' || err === null) return false
  return typeof Reflect.get(err, 'statusCode') === 'number'
}

const hasResponseMeta = (err: unknown): err is { meta: ApiResponse } => {
  if (typeof err !== 'object' || err === null) return false
  const meta = Reflect.get(err, 'meta')
  return typeof meta === 'object' && meta !== null
}

const getErrorType = (err: unknown): string => {
  if (hasStatusCode(err)) return String(err.statusCode)
  if (err instanceof Error) return err.name
  return 'Error'
}

const runHook = (name: string, hook: () => void) => {
  try {
    hook()
  } catch (error) {
    diag.error(`OpenSearch ${name} failed`, error)
  }
}

const getServerAttributes = (urls: URL[]): Attributes => {
  if (urls.length === 0) return {}
  const addresses = [...new Set(urls.map((url) => url.hostname))]
  const ports = [...new Set(urls.map((url) => url.port))]
  return {
    [ATTR_SERVER_ADDRESS]: addresses.join(','),
    ...(ports.length === 1 &&
      ports[0] && { [ATTR_SERVER_PORT]: Number(ports[0]) }),
  }
}

const setSpanResponseAttributes = (
  span: Span,
  response: Attributes,
  configuredServer: Attributes
) => {
  for (const [key, value] of Object.entries(response)) {
    if (
      configuredServer[ATTR_SERVER_ADDRESS] &&
      (key === ATTR_SERVER_ADDRESS || key === ATTR_SERVER_PORT)
    ) {
      continue
    }
    span.setAttribute(key, value)
  }
  for (const [key, value] of Object.entries(configuredServer)) {
    span.setAttribute(key, value)
  }
  if (response[ATTR_SERVER_ADDRESS]) {
    span.setAttribute('network.peer.address', response[ATTR_SERVER_ADDRESS])
  }
  if (response[ATTR_SERVER_PORT]) {
    span.setAttribute('network.peer.port', response[ATTR_SERVER_PORT])
  }
}

const getMetricResponseAttributes = (
  response: Attributes,
  configuredServer: Attributes
): Attributes => ({
  ...(configuredServer[ATTR_SERVER_ADDRESS]
    ? configuredServer
    : {
        ...(response[ATTR_SERVER_ADDRESS]
          ? { [ATTR_SERVER_ADDRESS]: response[ATTR_SERVER_ADDRESS] }
          : {}),
        ...(response[ATTR_SERVER_PORT]
          ? { [ATTR_SERVER_PORT]: response[ATTR_SERVER_PORT] }
          : {}),
      }),
  ...(response[ATTR_DB_RESPONSE_STATUS_CODE]
    ? {
        [ATTR_DB_RESPONSE_STATUS_CODE]: response[ATTR_DB_RESPONSE_STATUS_CODE],
      }
    : {}),
})

type OriginalRequestWithPromise = (
  this: Transport,
  params: TransportRequestParams,
  options?: TransportRequestOptions
) => TransportRequestPromise<ApiResponse>

type OriginalRequestWithCallback = (
  this: Transport,
  params: TransportRequestParams,
  options: TransportRequestOptions | undefined,
  callback: (err: ApiError, result: ApiResponse) => void
) => TransportRequestCallback

export const createPatchedRequest = (
  getTracer: () => Tracer,
  getMeter: () => Meter,
  config: OpenSearchInstrumentationConfig = {},
  original: OriginalRequest,
  clientVersion: string
) => {
  const originalWithPromise: OriginalRequestWithPromise = original
  const originalWithCallback: OriginalRequestWithCallback = original

  let durationHistogram: Histogram | undefined

  function patchedRequest(
    params: TransportRequestParams,
    options?: TransportRequestOptions
  ): TransportRequestPromise<ApiResponse>
  function patchedRequest(
    params: TransportRequestParams,
    options: TransportRequestOptions | undefined,
    callback: (err: ApiError, result: ApiResponse) => void
  ): TransportRequestCallback
  function patchedRequest(
    this: Transport,
    params: TransportRequestParams,
    options?: TransportRequestOptions,
    callback?: (err: ApiError, result: ApiResponse) => void
  ): TransportRequestPromise<ApiResponse> | TransportRequestCallback {
    const { index, operation, parameters } = parsePath(
      params.path,
      params.method
    )
    const queryText = serializeBody(params, config)
    const configuredUrls =
      this.connectionPool?.connections?.map((connection) => connection.url) ??
      []
    const configuredUrl = configuredUrls[0]
    const configuredServer = getServerAttributes(configuredUrls)
    const fullUrl = configuredUrl
      ? buildFullUrl(params.path, configuredUrl.origin)
      : undefined
    const bulkOperationCount = getBulkOperationCount(params)

    const spanAttributes: Attributes = {
      ...configuredServer,
      ...(fullUrl && { [ATTR_URL_FULL]: fullUrl }),
      [ATTR_DB_SYSTEM_NAME]: 'opensearch',
      ...(params.method && { [ATTR_HTTP_REQUEST_METHOD]: params.method }),
      ...(operation && { [ATTR_DB_OPERATION_NAME]: operation }),
      ...(index && {
        [ATTR_DB_COLLECTION_NAME]: index,
        [DB_OPERATION_PARAMETER_INDEX]: index,
      }),
      ...(queryText && { [ATTR_DB_QUERY_TEXT]: queryText }),
      ...(params.path.endsWith('/_bulk') &&
        bulkOperationCount !== undefined && {
          'db.operation.batch.size': bulkOperationCount,
        }),
    }
    for (const [key, value] of Object.entries(parameters ?? {})) {
      spanAttributes[`db.operation.parameter.${key}`] = value
    }

    const metricAttributes: Attributes = {
      [ATTR_DB_SYSTEM_NAME]: 'opensearch',
      ...(operation && { [ATTR_DB_OPERATION_NAME]: operation }),
      ...(index && { [ATTR_DB_COLLECTION_NAME]: index }),
    }

    const startTime = performance.now()
    const span = getTracer().startSpan(
      [operation, index].filter(Boolean).join(' ') || params.path,
      {
        kind: SpanKind.CLIENT,
        attributes: spanAttributes,
        startTime,
      }
    )
    runHook('requestHook', () => config.requestHook?.(span, params))

    const recordDuration = (extraAttributes: Attributes, endTime: number) => {
      try {
        durationHistogram ??= getMeter().createHistogram(
          METRIC_DB_CLIENT_OPERATION_DURATION,
          {
            unit: 's',
            description: 'Duration of database client operations.',
            advice: {
              explicitBucketBoundaries: [
                0.001, 0.0025, 0.005, 0.01, 0.025, 0.05, 0.1, 0.25, 0.5, 1, 2.5,
                5, 10,
              ],
            },
          }
        )
        durationHistogram.record((endTime - startTime) / 1000, {
          ...metricAttributes,
          ...extraAttributes,
        })
      } catch (error) {
        diag.error('OpenSearch duration recording failed', error)
      }
    }

    const endAndRecord = (attributes: Attributes) => {
      const endTime = performance.now()
      span.end(endTime)
      recordDuration(attributes, endTime)
    }

    const onSuccess = (res: ApiResponse) => {
      const responseAttributes = extractResponseAttributes(res)
      setSpanResponseAttributes(span, responseAttributes, configuredServer)
      if (config.moduleVersionAttributeName) {
        span.setAttribute(config.moduleVersionAttributeName, clientVersion)
      }

      runHook('responseHook', () => config.responseHook?.(span, res))
      endAndRecord(
        getMetricResponseAttributes(responseAttributes, configuredServer)
      )
    }

    const onError = (err: unknown) => {
      const errorType = getErrorType(err)
      span.setAttribute(ATTR_ERROR_TYPE, errorType)
      if (err instanceof Error) span.recordException(err)
      span.setStatus({ code: SpanStatusCode.ERROR })

      const responseAttributes = hasResponseMeta(err)
        ? extractResponseAttributes(err.meta)
        : {}
      setSpanResponseAttributes(span, responseAttributes, configuredServer)

      endAndRecord({
        ...getMetricResponseAttributes(responseAttributes, configuredServer),
        [ATTR_ERROR_TYPE]: errorType,
      })
    }

    const callCtx = config.suppressInternalInstrumentation
      ? suppressTracing(context.active())
      : trace.setSpan(context.active(), span)

    if (typeof callback === 'function') {
      const request = originalWithCallback.bind(this)
      try {
        return context.with(callCtx, () =>
          request(params, options, (err, res) => {
            err ? onError(err) : onSuccess(res)
            callback(err, res)
          })
        )
      } catch (error) {
        onError(error)
        throw error
      }
    }

    let result: TransportRequestPromise<ApiResponse>
    try {
      result = context.with(callCtx, () =>
        originalWithPromise.call(this, params, options)
      )
    } catch (error) {
      onError(error)
      throw error
    }
    const settled = result.then(
      (res: ApiResponse) => {
        onSuccess(res)
        return res
      },
      (err: unknown) => {
        onError(err)
        throw err
      }
    )
    return Object.assign(settled, { abort: result.abort })
  }

  return patchedRequest
}
