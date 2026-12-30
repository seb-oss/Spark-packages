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
  type Histogram,
  type Meter,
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
  METRIC_DB_CLIENT_OPERATION_DURATION,
} from '@opentelemetry/semantic-conventions'
import { parsePath } from './parse-path'
import { extractResponseAttributes } from './response-attributes'
import { serializeBody } from './serialize-body'
import type { OpenSearchInstrumentationConfig } from './types'

export type OriginalRequest = Transport['request']

const DB_OPERATION_PARAMETER_INDEX = 'db.operation.parameter.index'

interface ErrorWithStatusCode {
  statusCode: number
}

const hasStatusCode = (err: unknown): err is ErrorWithStatusCode => {
  if (typeof err !== 'object' || err === null) return false
  return typeof Reflect.get(err, 'statusCode') === 'number'
}

const getErrorType = (err: unknown): string => {
  if (hasStatusCode(err)) return String(err.statusCode)
  if (err instanceof Error) return err.name
  return 'Error'
}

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
    const { index, operation } = parsePath(params.path, params.method)
    const queryText = serializeBody(params, config)

    const spanAttributes: Attributes = {
      [ATTR_DB_SYSTEM_NAME]: 'opensearch',
      ...(params.method && { [ATTR_HTTP_REQUEST_METHOD]: params.method }),
      ...(operation && { [ATTR_DB_OPERATION_NAME]: operation }),
      ...(index && {
        [ATTR_DB_COLLECTION_NAME]: index,
        [DB_OPERATION_PARAMETER_INDEX]: index,
      }),
      ...(queryText && { [ATTR_DB_QUERY_TEXT]: queryText }),
    }

    const metricAttributes: Attributes = {
      [ATTR_DB_SYSTEM_NAME]: 'opensearch',
      ...(operation && { [ATTR_DB_OPERATION_NAME]: operation }),
      ...(index && { [ATTR_DB_COLLECTION_NAME]: index }),
    }

    const span = getTracer().startSpan(
      [operation, index].filter(Boolean).join(' ') || params.path,
      {
        kind: SpanKind.CLIENT,
        attributes: spanAttributes,
      }
    )
    config.requestHook?.(span, params)

    const startTime = Date.now()

    const recordDuration = (extraAttributes: Attributes = {}) => {
      durationHistogram ??= getMeter().createHistogram(
        METRIC_DB_CLIENT_OPERATION_DURATION,
        {
          unit: 's',
          description: 'Duration of database client operations.',
        }
      )
      durationHistogram.record((Date.now() - startTime) / 1000, {
        ...metricAttributes,
        ...extraAttributes,
      })
    }

    const onSuccess = (res: ApiResponse) => {
      const responseAttributes = extractResponseAttributes(res)
      for (const [key, value] of Object.entries(responseAttributes)) {
        span.setAttribute(key, value)
      }
      if (config.moduleVersionAttributeName) {
        span.setAttribute(config.moduleVersionAttributeName, clientVersion)
      }

      recordDuration({
        ...(responseAttributes[ATTR_SERVER_ADDRESS] && {
          [ATTR_SERVER_ADDRESS]: responseAttributes[ATTR_SERVER_ADDRESS],
        }),
        ...(responseAttributes[ATTR_SERVER_PORT] && {
          [ATTR_SERVER_PORT]: responseAttributes[ATTR_SERVER_PORT],
        }),
        ...(responseAttributes[ATTR_DB_RESPONSE_STATUS_CODE] && {
          [ATTR_DB_RESPONSE_STATUS_CODE]:
            responseAttributes[ATTR_DB_RESPONSE_STATUS_CODE],
        }),
      })

      config.responseHook?.(span, res)
      span.end()
    }

    const onError = (err: unknown) => {
      const errorType = getErrorType(err)
      span.setAttribute(ATTR_ERROR_TYPE, errorType)
      if (err instanceof Error) span.recordException(err)
      span.setStatus({ code: SpanStatusCode.ERROR })

      recordDuration({ [ATTR_ERROR_TYPE]: errorType })
      span.end()
    }

    const callCtx = config.suppressInternalInstrumentation
      ? suppressTracing(context.active())
      : trace.setSpan(context.active(), span)

    if (typeof callback === 'function') {
      const request = originalWithCallback.bind(this)
      return context.with(callCtx, () =>
        request(params, options, (err, res) => {
          err ? onError(err) : onSuccess(res)
          callback(err, res)
        })
      )
    }

    const result = context.with(callCtx, () =>
      originalWithPromise.call(this, params, options)
    )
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
