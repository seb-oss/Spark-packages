import {
  ATTR_CLIENT_ADDRESS,
  ATTR_ERROR_TYPE,
  ATTR_HTTP_REQUEST_METHOD,
  ATTR_HTTP_RESPONSE_STATUS_CODE,
  ATTR_HTTP_ROUTE,
  ATTR_NETWORK_PROTOCOL_VERSION,
  ATTR_SERVER_ADDRESS,
  ATTR_SERVER_PORT,
  ATTR_URL_PATH,
  ATTR_URL_QUERY,
  ATTR_URL_SCHEME,
  ATTR_USER_AGENT_ORIGINAL,
  METRIC_HTTP_SERVER_REQUEST_DURATION,
} from '@opentelemetry/semantic-conventions'
import {
  type APIServerDefinition,
  type APIServerOptions,
  createHttpError,
  type HttpError,
  type RouteHandler,
  type Verb,
} from '@sebspark/openapi-core'
import { getLogger, getTracer, SpanStatusCode } from '@sebspark/otel'
import {
  type ErrorRequestHandler,
  json,
  type NextFunction,
  type Request,
  type Response,
  Router,
} from 'express'
import pkg from '../package.json' with { type: 'json' }

const verbs = [
  'get',
  'post',
  'put',
  'patch',
  'delete',
] as const satisfies readonly Verb[]

export type TypedRouterOptions = APIServerOptions & {
  /**
   * Traces and logs every request (a span per route, an `info` log on success
   * and an `error` log on failure). Defaults to `true`. Turn it off when the
   * app instruments its own handlers, so requests are not traced and logged
   * twice. Errors are still answered by the router's error handler.
   */
  instrumentation?: boolean
}

export const TypedRouter = (
  api: APIServerDefinition,
  options: TypedRouterOptions = {}
): Router => {
  const { instrumentation = true } = options
  const logger = getLogger(pkg.name)
  const tracer = getTracer(pkg.name)
  const router = Router()

  router.use(json())

  // Add global pre to router
  const preUsings = Array.isArray(options.pre)
    ? options.pre
    : options.pre
      ? [options.pre]
      : []
  for (const pre of preUsings) {
    router.use(pre)
  }

  // loop through urls on server definition
  for (const [url, methods] of Object.entries(api)) {
    // loop through methods on url
    for (const method of verbs) {
      const route = methods[method]
      if (!route) continue

      // Build handler for url/method
      const plainHandler = async (
        req: Request,
        res: Response,
        next: NextFunction
      ) => {
        try {
          const [status, response] = await route.handler(req)
          send(res, status, response)
        } catch (error) {
          next(error)
        }
      }

      const instrumentedHandler = async (
        req: Request,
        res: Response,
        next: NextFunction
      ) => {
        const startTime = performance.now()
        const span = tracer.startSpan(`${method.toUpperCase()} ${url}`)
        const query = req.url.split('?')[1]
        const port = req.socket.localPort
        const ip = req.ip
        const userAgent = req.get('user-agent')
        const requestAttributes = {
          [ATTR_HTTP_REQUEST_METHOD]: req.method,
          [ATTR_HTTP_ROUTE]: url,
          [ATTR_URL_PATH]: req.path,
          ...(query && { [ATTR_URL_QUERY]: query }),
          [ATTR_URL_SCHEME]: req.protocol,
          [ATTR_SERVER_ADDRESS]: req.hostname,
          ...(port && { [ATTR_SERVER_PORT]: port }),
          [ATTR_NETWORK_PROTOCOL_VERSION]: req.httpVersion,
          ...(ip && { [ATTR_CLIENT_ADDRESS]: ip }),
          ...(userAgent && { [ATTR_USER_AGENT_ORIGINAL]: userAgent }),
        }
        span.setAttributes(requestAttributes)

        try {
          const [status, response] = await route.handler(req)

          span.setAttributes({ [ATTR_HTTP_RESPONSE_STATUS_CODE]: status })
          span.setStatus({ code: SpanStatusCode.OK })

          send(res, status, response)

          if (!response) {
            return
          }

          logger.info(`${method.toUpperCase()} ${url} ${status}`, {
            ...requestAttributes,
            [METRIC_HTTP_SERVER_REQUEST_DURATION]:
              (performance.now() - startTime) / 1000,
          })
        } catch (error) {
          const err = error instanceof Error ? error : new Error(String(error))
          const statusCode =
            'statusCode' in err && typeof err.statusCode === 'number'
              ? err.statusCode
              : undefined
          span.recordException(err)
          span.setStatus({ code: SpanStatusCode.ERROR, message: err.message })
          span.setAttribute(ATTR_ERROR_TYPE, err.constructor.name)

          if (statusCode) {
            span.setAttributes({
              [ATTR_HTTP_RESPONSE_STATUS_CODE]: statusCode,
            })
          }

          logger.error(`${method.toUpperCase()} ${url}`, err, {
            ...requestAttributes,
            [METRIC_HTTP_SERVER_REQUEST_DURATION]:
              (performance.now() - startTime) / 1000,
          })

          next(error)
        } finally {
          span.setAttribute(
            METRIC_HTTP_SERVER_REQUEST_DURATION,
            (performance.now() - startTime) / 1000
          )
          span.end()
        }
      }

      const pre = Array.isArray(route.pre)
        ? route.pre
        : route.pre
          ? [route.pre]
          : []
      const handlers = pre.concat(
        instrumentation ? instrumentedHandler : plainHandler
      )

      router[method](url, ...handlers)
    }
  }

  router.use(errorHandler)

  return router
}

const send = (
  res: Response,
  status: number,
  response: Awaited<ReturnType<RouteHandler['handler']>>[1] | undefined
) => {
  res.status(status)

  if (!response) {
    res.end()
    return
  }

  const { data } = response
  const headers = 'headers' in response ? response.headers : undefined

  if (headers) {
    for (const [name, value] of Object.entries(headers)) {
      res.setHeader(name, value)
    }
  }

  if (data) {
    res.send(data)
  } else {
    res.end()
  }
}

const errorHandler: ErrorRequestHandler = (err, _req, res, next) => {
  let error: HttpError = err

  if (!error.message || !error.statusCode) {
    let internal: Error
    if (err instanceof Error) {
      internal = err
    } else {
      /* istanbul ignore else */
      if (typeof err === 'string') {
        internal = new Error(err)
      } else {
        internal = new Error(JSON.stringify(err || ''))
      }
    }
    error = createHttpError(500, undefined, internal)
  }

  const showStack = process.env.NODE_ENV !== 'production'
  res.status(error.statusCode).send(error.toJSON(showStack))
  next(error)
}
