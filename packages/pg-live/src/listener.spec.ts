import { afterEach, describe, expect, it, vi } from 'vitest'

describe('createListener', () => {
  afterEach(() => {
    vi.resetModules()
    vi.clearAllMocks()
  })

  it('retries with a growing reconnect delay, capped at 5 seconds', async () => {
    const reconnectDelays: number[] = []
    const connectPlan: Array<'ok' | 'fail'> = [
      'ok',
      'fail',
      'fail',
      'fail',
      'fail',
      'fail',
      'fail',
      'fail',
      'ok',
    ]
    const clients: FakeClient[] = []

    class FakeClient {
      readonly #listeners = new Map<
        string,
        Array<(...args: unknown[]) => void>
      >()

      constructor(_: { connectionString: string }) {
        clients.push(this)
      }

      on(event: string, listener: (...args: unknown[]) => void) {
        const listeners = this.#listeners.get(event) ?? []
        listeners.push(listener)
        this.#listeners.set(event, listeners)
        return this
      }

      emit(event: string, ...args: unknown[]) {
        for (const listener of this.#listeners.get(event) ?? [])
          listener(...args)
      }

      async connect() {
        const next = connectPlan.shift() ?? 'ok'
        if (next === 'fail') throw new Error('connect failed')
      }

      async query(_: string) {
        return { rows: [] }
      }

      async end() {}
    }

    vi.doMock('pg', () => ({ Client: FakeClient }))
    vi.doMock('node:timers/promises', () => ({
      setTimeout: async (ms: number) => {
        reconnectDelays.push(ms)
      },
    }))

    const { createListener } = await import('./listener')
    const onReconnect = vi.fn()
    const listener = createListener({ connectionString: 'postgres://example' })
    const stop = await listener.listen('prefs_changed', {
      onNotify: () => {},
      onReconnect,
    })

    clients[0]?.emit('end')

    await vi.waitFor(() => expect(onReconnect).toHaveBeenCalledTimes(1))
    expect(reconnectDelays).toEqual([100, 200, 400, 800, 1600, 3200, 5000])

    await stop()
    await listener.close()
  })
})
