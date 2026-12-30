import opensearchPkg from '@opensearch-project/opensearch/package.json' with {
  type: 'json',
}
import {
  type Meter,
  type MeterProvider,
  metrics,
  type Tracer,
  type TracerProvider,
  trace,
} from '@opentelemetry/api'
import { InstrumentationBase } from '@opentelemetry/instrumentation'
import pkg from '../package.json' with { type: 'json' }
import { registerInstrumentation } from './patch-manager'
import type { OpenSearchInstrumentationConfig } from './types'

export type { OpenSearchInstrumentationConfig } from './types'

const PACKAGE_NAME: string = pkg.name
const PACKAGE_VERSION: string = pkg.version
const OPENSEARCH_CLIENT_VERSION: string = opensearchPkg.version
const SCHEMA_URL = 'https://opentelemetry.io/schemas/1.45.0'

export class OpenSearchInstrumentation extends InstrumentationBase {
  private readonly osConfig: OpenSearchInstrumentationConfig
  private _unregister: (() => void) | undefined
  private schemaTracer: Tracer = trace
    .getTracerProvider()
    .getTracer(PACKAGE_NAME, PACKAGE_VERSION, { schemaUrl: SCHEMA_URL })
  private schemaMeter: Meter = metrics.getMeter(PACKAGE_NAME, PACKAGE_VERSION, {
    schemaUrl: SCHEMA_URL,
  })

  constructor(config: OpenSearchInstrumentationConfig = {}) {
    super(PACKAGE_NAME, PACKAGE_VERSION, { ...config, enabled: false })
    this.osConfig = config
    if (config.enabled !== false) {
      this.enable()
    }
  }

  override setTracerProvider(tracerProvider: TracerProvider): void {
    super.setTracerProvider(tracerProvider)
    this.schemaTracer = tracerProvider.getTracer(
      PACKAGE_NAME,
      PACKAGE_VERSION,
      { schemaUrl: SCHEMA_URL }
    )
  }

  override setMeterProvider(meterProvider: MeterProvider): void {
    super.setMeterProvider(meterProvider)
    this.schemaMeter = meterProvider.getMeter(PACKAGE_NAME, PACKAGE_VERSION, {
      schemaUrl: SCHEMA_URL,
    })
  }

  protected init() {}

  override enable() {
    if (this._unregister) return
    this._unregister = registerInstrumentation({
      config: this.osConfig,
      getTracer: () => this.schemaTracer,
      getMeter: () => this.schemaMeter,
      clientVersion: OPENSEARCH_CLIENT_VERSION,
    })
  }

  override disable() {
    this._unregister?.()
    this._unregister = undefined
  }
}
