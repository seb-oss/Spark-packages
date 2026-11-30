import type { Pool } from 'pg'
import { describe, it } from 'vitest'
import { defineTable, writeAndNotify } from './index'

// Type tests are only type-checked, never run, so the pool only needs to be declared.
declare const pool: Pool

describe('writeAndNotify', () => {
  it('accepts keys in the key column type', () => {
    type Order = { id: number; note: string }
    const orders = defineTable<Order>({ table: 'orders', key: 'id' })

    writeAndNotify(pool, orders, async () => [42])
  })
})
