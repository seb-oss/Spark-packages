import type { RequestLike } from './types'

/** Fails with a clear error when a request is missing, instead of a TypeError deep in URL building. */
export const MISSING_REQUEST_ERROR = 'hyper-media: request is required'

/** Fails with a clear error when a request is missing, instead of a TypeError deep in URL building. */
export function assertRequest(
  req: RequestLike | undefined
): asserts req is RequestLike {
  if (!req) {
    throw new TypeError(MISSING_REQUEST_ERROR)
  }
}
