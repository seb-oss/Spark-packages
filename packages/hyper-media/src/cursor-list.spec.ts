import type { Request } from 'express'
import { describe, expect, it } from 'vitest'
import { toCursorListEntity } from './cursor-list'
import { toEntity } from './entity'
import type { Entity } from './types'

interface TestItem {
  id: number
  name: string
}

const mockRequest = (
  headers: Partial<Record<string, string | undefined>> = {},
  originalUrl = '/orders'
): Request => {
  const defaultHeaders: Record<string, string> = {
    'x-forwarded-host': 'api.example.com',
    'x-forwarded-prefix': '/trading/exchange,/v1',
  }
  const merged = { ...defaultHeaders, ...headers }
  return {
    get: (name: string) => merged[name.toLowerCase()] ?? null,
    originalUrl,
  } as Partial<Request> as Request
}

const items: TestItem[] = [
  { id: 1, name: 'Order 1' },
  { id: 2, name: 'Order 2' },
  { id: 3, name: 'Order 3' },
]

const mappedItems: Entity<TestItem>[] = items.map((item) =>
  toEntity(mockRequest(), item, { self: `./orders/${item.id}` })
)

describe('toCursorListEntity', () => {
  describe('data', () => {
    it('includes pre-mapped items', () => {
      const req = mockRequest()
      const entity = toCursorListEntity(req, mappedItems, 10, 'next-abc')
      expect(entity.data).toEqual(mappedItems)
    })
    it('handles empty data', () => {
      const req = mockRequest()
      const entity = toCursorListEntity(req, [], 10)
      expect(entity.data).toEqual([])
    })
  })

  describe('meta', () => {
    it('includes pageSize and nextCursor', () => {
      const req = mockRequest()
      const entity = toCursorListEntity(req, mappedItems, 10, 'next-abc')
      expect(entity.meta).toEqual({ pageSize: 10, nextCursor: 'next-abc' })
    })
    it('includes pageSize, nextCursor and prevCursor', () => {
      const req = mockRequest()
      const entity = toCursorListEntity(
        req,
        mappedItems,
        10,
        'next-abc',
        'prev-abc'
      )
      expect(entity.meta).toEqual({
        pageSize: 10,
        nextCursor: 'next-abc',
        prevCursor: 'prev-abc',
      })
    })
    it('includes only pageSize when no cursors', () => {
      const req = mockRequest()
      const entity = toCursorListEntity(req, mappedItems, 10)
      expect(entity.meta).toEqual({ pageSize: 10 })
    })
  })

  describe('self link', () => {
    it('constructs self link from request', () => {
      const req = mockRequest()
      const entity = toCursorListEntity(req, mappedItems, 10, 'next-abc')
      expect(entity.links.self).toEqual({
        method: 'GET',
        href: '//api.example.com/trading/exchange/v1/orders',
      })
    })
    it('self link preserves existing query params', () => {
      const req = mockRequest({}, '/orders?status=active')
      const entity = toCursorListEntity(req, mappedItems, 10, 'next-abc')
      expect(entity.links.self).toEqual({
        method: 'GET',
        href: '//api.example.com/trading/exchange/v1/orders?status=active',
      })
    })
  })

  describe('first link', () => {
    it('strips cursor params from current url', () => {
      const req = mockRequest({}, '/orders?nextCursor=abc&pageSize=10')
      const entity = toCursorListEntity(req, mappedItems, 10, 'next-abc')
      expect(entity.links.first).toEqual({
        method: 'GET',
        href: '//api.example.com/trading/exchange/v1/orders',
      })
    })
    it('preserves non-cursor query params', () => {
      const req = mockRequest({}, '/orders?status=active&nextCursor=abc')
      const entity = toCursorListEntity(req, mappedItems, 10, 'next-abc')
      expect(entity.links.first).toEqual({
        method: 'GET',
        href: '//api.example.com/trading/exchange/v1/orders?status=active',
      })
    })
    it('preserves multiple non-cursor query params', () => {
      const req = mockRequest(
        {},
        '/orders?status=active&type=fund&nextCursor=abc&prevCursor=xyz'
      )
      const entity = toCursorListEntity(req, mappedItems, 10, 'next-abc')
      expect(entity.links.first).toEqual({
        method: 'GET',
        href: '//api.example.com/trading/exchange/v1/orders?status=active&type=fund',
      })
    })
  })

  describe('next link', () => {
    it('is absent when nextCursor is not provided', () => {
      const req = mockRequest()
      const entity = toCursorListEntity(req, mappedItems, 10)
      expect(entity.links.next).toBeUndefined()
    })
    it('is absent when nextCursor is undefined', () => {
      const req = mockRequest()
      const entity = toCursorListEntity(req, mappedItems, 10, undefined)
      expect(entity.links.next).toBeUndefined()
    })
    it('includes nextCursor query param', () => {
      const req = mockRequest()
      const entity = toCursorListEntity(req, mappedItems, 10, 'next-abc')
      expect(entity.links.next).toEqual({
        method: 'GET',
        href: '//api.example.com/trading/exchange/v1/orders?nextCursor=next-abc&pageSize=10',
      })
    })
    it('preserves existing query params', () => {
      const req = mockRequest({}, '/orders?status=active')
      const entity = toCursorListEntity(req, mappedItems, 10, 'next-abc')
      expect(entity.links.next).toEqual({
        method: 'GET',
        href: '//api.example.com/trading/exchange/v1/orders?status=active&nextCursor=next-abc&pageSize=10',
      })
    })
    it('replaces existing nextCursor query param', () => {
      const req = mockRequest({}, '/orders?nextCursor=old&status=active')
      const entity = toCursorListEntity(req, mappedItems, 10, 'next-abc')
      expect(entity.links.next).toEqual({
        method: 'GET',
        href: '//api.example.com/trading/exchange/v1/orders?status=active&nextCursor=next-abc&pageSize=10',
      })
    })
  })

  describe('prev link', () => {
    it('is absent when prevCursor is not provided', () => {
      const req = mockRequest()
      const entity = toCursorListEntity(req, mappedItems, 10, 'next-abc')
      expect(entity.links.prev).toBeUndefined()
    })
    it('is absent when prevCursor is undefined', () => {
      const req = mockRequest()
      const entity = toCursorListEntity(
        req,
        mappedItems,
        10,
        'next-abc',
        undefined
      )
      expect(entity.links.prev).toBeUndefined()
    })
    it('includes prevCursor query param', () => {
      const req = mockRequest()
      const entity = toCursorListEntity(
        req,
        mappedItems,
        10,
        'next-abc',
        'prev-abc'
      )
      expect(entity.links.prev).toEqual({
        method: 'GET',
        href: '//api.example.com/trading/exchange/v1/orders?prevCursor=prev-abc&pageSize=10',
      })
    })
    it('preserves existing query params', () => {
      const req = mockRequest({}, '/orders?status=active')
      const entity = toCursorListEntity(
        req,
        mappedItems,
        10,
        'next-abc',
        'prev-abc'
      )
      expect(entity.links.prev).toEqual({
        method: 'GET',
        href: '//api.example.com/trading/exchange/v1/orders?status=active&prevCursor=prev-abc&pageSize=10',
      })
    })
    it('replaces existing prevCursor query param', () => {
      const req = mockRequest({}, '/orders?prevCursor=old&status=active')
      const entity = toCursorListEntity(
        req,
        mappedItems,
        10,
        'next-abc',
        'prev-abc'
      )
      expect(entity.links.prev).toEqual({
        method: 'GET',
        href: '//api.example.com/trading/exchange/v1/orders?status=active&prevCursor=prev-abc&pageSize=10',
      })
    })
  })

  describe('query param merging', () => {
    it('preserves multiple filters on next link', () => {
      const req = mockRequest(
        {},
        '/orders?status=active&type=fund&category=equity'
      )
      const entity = toCursorListEntity(req, mappedItems, 10, 'next-abc')
      expect(entity.links.next).toEqual({
        method: 'GET',
        href: '//api.example.com/trading/exchange/v1/orders?status=active&type=fund&category=equity&nextCursor=next-abc&pageSize=10',
      })
    })
    it('preserves multiple filters on prev link', () => {
      const req = mockRequest(
        {},
        '/orders?status=active&type=fund&category=equity'
      )
      const entity = toCursorListEntity(
        req,
        mappedItems,
        10,
        'next-abc',
        'prev-abc'
      )
      expect(entity.links.prev).toEqual({
        method: 'GET',
        href: '//api.example.com/trading/exchange/v1/orders?status=active&type=fund&category=equity&prevCursor=prev-abc&pageSize=10',
      })
    })

    describe('request validation', () => {
      it('fails clearly when req is undefined', () => {
        expect(() =>
          toCursorListEntity(undefined as never, mappedItems, 10, 'next-abc')
        ).toThrow('hyper-media: request is required')
      })
    })
  })
})
