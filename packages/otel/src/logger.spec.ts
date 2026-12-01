import { setTimeout } from 'node:timers/promises'
import { context, logs, trace } from '@opentelemetry/api'
import { resourceFromAttributes } from '@opentelemetry/resources'
import {
  InMemoryLogRecordExporter,
  LoggerProvider,
  SimpleLogRecordProcessor,
} from '@opentelemetry/sdk-logs'
import { ATTR_SERVICE_NAME } from '@opentelemetry/semantic-conventions'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import { getLogger, initialize } from './index'

describe('getLogger', () => {
  it('does not throw if OTEL is not yet initialized at initialization', () => {
    process.env.NODE_ENV = 'not test'
    expect(() => getLogger()).not.toThrow()
    process.env.NODE_ENV = 'test'
  })
  it('warns if OTEL is not yet initialized at first log call', () => {
    process.env.NODE_ENV = 'not test'
    const warn = vi.spyOn(console, 'warn')
    const log = vi.spyOn(console, 'log')

    expect(() => getLogger().info('hello')).not.toThrow()
    expect(warn).toHaveBeenCalledWith(
      expect.stringContaining('OTEL must be initialized')
    )
    expect(log).toHaveBeenCalledWith('[INFO] hello')

    warn.mockRestore()
    log.mockRestore()
    process.env.NODE_ENV = 'test'
  })
  it('warns only once across multiple log calls before initialization', () => {
    process.env.NODE_ENV = 'not test'
    const warn = vi.spyOn(console, 'warn')
    const log = vi.spyOn(console, 'log')

    const logger = getLogger()
    logger.info('hello')
    logger.info('world')
    logger.warn('something')

    expect(warn).toHaveBeenCalledTimes(1)

    warn.mockRestore()
    log.mockRestore()
    process.env.NODE_ENV = 'test'
  })
  it('does not warn if NODE_ENV=test', () => {
    process.env.NODE_ENV = 'test'
    const warn = vi.spyOn(console, 'warn')
    const log = vi.spyOn(console, 'log')
    const info = vi.spyOn(console, 'info')

    expect(() => getLogger().info('hello')).not.toThrow()

    expect(warn).not.toHaveBeenCalled()
    expect(log).not.toHaveBeenCalled()
  })

  describe('after initialize()', () => {
    let exporter: InMemoryLogRecordExporter
    let provider: LoggerProvider

    beforeEach(async () => {
      await initialize()

      exporter = new InMemoryLogRecordExporter()
      provider = new LoggerProvider({
        resource: resourceFromAttributes({
          [ATTR_SERVICE_NAME]: 'test-service',
        }),
        processors: [new SimpleLogRecordProcessor({ exporter })],
      })

      // Overwrite logger provider
      logs.disable()
      logs.setGlobalLoggerProvider(provider)
    })
    it('emits an INFO log record with default attributes', async () => {
      const logger = getLogger('unit-test-service')
      logger.info('Hello from test', { foo: 'bar' })
      await provider.forceFlush()

      const records = exporter.getFinishedLogRecords()
      expect(records).toHaveLength(1)
      const record = records.find((r) => r.body === 'Hello from test')

      expect(record).toBeDefined()
      expect(record?.severityText).toBe('INFO')
      expect(record?.attributes?.foo).toBe('bar')
      expect(record?.attributes?.['component.name']).toBe('unit-test-service')
    })
    it('emits a WARN severity record for warn()', async () => {
      const logger = getLogger('warn-service')
      logger.warn('Something might be wrong')
      await provider.forceFlush()

      const records = exporter.getFinishedLogRecords()
      const warnRecord = records.find(
        (r) => r.body === 'Something might be wrong'
      )

      expect(warnRecord).toBeDefined()
      expect(warnRecord?.severityText).toBe('WARN')
      expect(warnRecord?.severityNumber).toBe(13)
    })
    it('records an error message when given an Error object', async () => {
      const logger = getLogger('error-service')
      logger.error(new Error('Something went wrong'))
      await provider.forceFlush()

      const records = exporter.getFinishedLogRecords()

      const errorRecord = records.find((r) => r.severityText === 'ERROR')
      expect(errorRecord).toBeDefined()
      expect(errorRecord?.body).toContain('Something went wrong')
    })
    it('records an error message with error attached', async () => {
      const logger = getLogger('error-service')
      logger.error(new Error('Something went wrong'), new Error('new error'))
      await provider.forceFlush()

      const records = exporter.getFinishedLogRecords()

      const errorRecord = records.find((r) => r.severityText === 'ERROR')
      expect(errorRecord).toBeDefined()
      expect(errorRecord?.body).toContain(
        'Error: Something went wrong: Error: new error'
      )
    })
    it('info accepts (string, Error) signature', async () => {
      const logger = getLogger('test-service')
      const err = new Error('something broke')
      logger.info('context message', err)
      await provider.forceFlush()

      const records = exporter.getFinishedLogRecords()
      const record = records.find((r) => r.severityText === 'INFO')
      expect(record).toBeDefined()
      expect(record?.body).toContain('context message')
      expect(record?.body).toContain('something broke')
    })
    it('warn accepts (string, Error, attrs) signature', async () => {
      const logger = getLogger('test-service')
      const err = new Error('disk full')
      logger.warn('storage issue', err, { disk: '/dev/sda1' })
      await provider.forceFlush()

      const records = exporter.getFinishedLogRecords()
      const record = records.find((r) => r.severityText === 'WARN')
      expect(record).toBeDefined()
      expect(record?.body).toContain('storage issue')
      expect(record?.body).toContain('disk full')
      expect(record?.attributes?.disk).toBe('/dev/sda1')
    })
    it('debug accepts (Error) signature', async () => {
      const logger = getLogger('test-service')
      const err = new Error('debug trace')
      logger.debug(err)
      await provider.forceFlush()

      const records = exporter.getFinishedLogRecords()
      const record = records.find((r) => r.severityText === 'DEBUG')
      expect(record).toBeDefined()
      expect(record?.body).toContain('debug trace')
    })
    it('includes trace and span ids if available', async () => {
      const tracer = trace.getTracer('test')
      const span = tracer.startSpan('test-span')

      context.with(trace.setSpan(context.active(), span), () => {
        const logger = getLogger()
        logger.info('inside-span')
      })

      span.end()
      await provider.forceFlush()
      await setTimeout(50)

      const record = exporter
        .getFinishedLogRecords()
        .find((r) => r.body === 'inside-span')

      expect(record?.attributes?.trace_id).toBeDefined()
      expect(record?.attributes?.span_id).toBeDefined()
    })

    describe('setAttrs', () => {
      it('merges new attrs into subsequent log records by default', async () => {
        const logger = getLogger('merge-service')
        logger.setAttrs({ 'x-request-id': 'req-1' })
        logger.info('merged attrs')
        await provider.forceFlush()

        const record = exporter
          .getFinishedLogRecords()
          .find((r) => r.body === 'merged attrs')

        expect(record?.attributes?.['x-request-id']).toBe('req-1')
        expect(record?.attributes?.['component.name']).toBe('merge-service')
      })
      it('keeps previously set attrs across multiple calls when merging', async () => {
        const logger = getLogger('merge-service-2')
        logger.setAttrs({ 'x-request-id': 'req-1' })
        logger.setAttrs({ userId: 'user-1' })
        logger.info('merged attrs twice')
        await provider.forceFlush()

        const record = exporter
          .getFinishedLogRecords()
          .find((r) => r.body === 'merged attrs twice')

        expect(record?.attributes?.['x-request-id']).toBe('req-1')
        expect(record?.attributes?.userId).toBe('user-1')
      })
      it('replaces all default attrs when merge is false', async () => {
        const logger = getLogger('replace-service')
        logger.setAttrs({ 'x-request-id': 'req-2' }, { merge: false })
        logger.info('replaced attrs')
        await provider.forceFlush()

        const record = exporter
          .getFinishedLogRecords()
          .find((r) => r.body === 'replaced attrs')

        expect(record?.attributes?.['x-request-id']).toBe('req-2')
        expect(record?.attributes?.['component.name']).toBeUndefined()
      })
      it('allows per-call attrs to override attrs set via setAttrs', async () => {
        const logger = getLogger('override-service')
        logger.setAttrs({ 'x-request-id': 'req-3' })
        logger.info('override attrs', { 'x-request-id': 'req-override' })
        await provider.forceFlush()

        const record = exporter
          .getFinishedLogRecords()
          .find((r) => r.body === 'override attrs')

        expect(record?.attributes?.['x-request-id']).toBe('req-override')
      })
      it('only affects the logger instance it was called on', async () => {
        const loggerA = getLogger('instance-a')
        const loggerB = getLogger('instance-b')
        loggerA.setAttrs({ 'x-request-id': 'req-a' })
        loggerB.info('instance b log')
        await provider.forceFlush()

        const record = exporter
          .getFinishedLogRecords()
          .find((r) => r.body === 'instance b log')

        expect(record?.attributes?.['x-request-id']).toBeUndefined()
      })
    })
  })
})
