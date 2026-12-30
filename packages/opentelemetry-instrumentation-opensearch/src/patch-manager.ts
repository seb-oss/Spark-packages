import Transport from '@opensearch-project/opensearch/lib/Transport.js'
import type { Meter, Tracer } from '@opentelemetry/api'
import { createPatchedRequest, type OriginalRequest } from './patch-request'
import type { OpenSearchInstrumentationConfig } from './types'

interface Registration {
  config: OpenSearchInstrumentationConfig
  getTracer: () => Tracer
  getMeter: () => Meter
  clientVersion: string
}

let original: OriginalRequest | undefined
const registrations = new Map<symbol, Registration>()

const rebuild = () => {
  if (!original) return
  let request = original
  for (const registration of registrations.values()) {
    request = createPatchedRequest(
      registration.getTracer,
      registration.getMeter,
      registration.config,
      request,
      registration.clientVersion
    )
  }
  Transport.prototype.request = request
}

export const registerInstrumentation = (
  registration: Registration
): (() => void) => {
  const id = Symbol('opensearch-instrumentation')
  if (registrations.size === 0) original = Transport.prototype.request
  registrations.set(id, registration)
  rebuild()

  return () => {
    registrations.delete(id)
    if (registrations.size === 0 && original) {
      Transport.prototype.request = original
      original = undefined
    } else {
      rebuild()
    }
  }
}
