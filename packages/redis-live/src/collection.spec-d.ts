import { describe, it } from 'vitest'
import { defineCollection } from './collection'

describe('defineCollection', () => {
  it('accepts a key property that holds a string', () => {
    type Order = { id: string; note: string }

    defineCollection<Order>({ namespace: 'orders', key: 'id' })
  })
})
