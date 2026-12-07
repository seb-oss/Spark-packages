import { describe, expect, it } from 'vitest'
import { linkTo, resolveLinks } from './links'
import type { RequestLike } from './types'

const headers: Record<string, string> = {
  'x-forwarded-host': 'api.example.com',
  'x-forwarded-prefix': '/trading/exchange,/v1',
}

// Only `get` and `originalUrl`, no cast needed
const req: RequestLike = {
  get: ((name: string) => headers[name.toLowerCase()]) as RequestLike['get'],
  originalUrl: '/orders',
}

const base = '//api.example.com/trading/exchange/v1'

describe('linkTo', () => {
  it.each([
    ['get', 'GET'],
    ['post', 'POST'],
    ['put', 'PUT'],
    ['patch', 'PATCH'],
    ['delete', 'DELETE'],
  ] as const)('%s builds a %s link', (verb, method) => {
    expect(linkTo(req)[verb]('/orders/2/tests')).toEqual({
      method,
      href: `${base}/orders/2/tests`,
    })
  })

  it('keeps the query string of the path', () => {
    expect(linkTo(req).get('/orders?language=sv').href).toBe(
      `${base}/orders?language=sv`
    )
  })

  it('fails clearly without a request', () => {
    expect(() => linkTo(undefined as unknown as RequestLike)).toThrow(
      'hyper-media: request is required'
    )
  })
})

describe('resolveLinks', () => {
  it('resolves hrefs, keeps other properties and drops undefined', () => {
    expect(
      resolveLinks(req, {
        cancel: { method: 'DELETE', href: '/orders/1', title: 'Cancel' },
        replace: undefined,
      })
    ).toEqual({
      cancel: { method: 'DELETE', href: `${base}/orders/1`, title: 'Cancel' },
    })
  })

  it('fails clearly without a request', () => {
    expect(() => resolveLinks(undefined as unknown as RequestLike, {})).toThrow(
      'hyper-media: request is required'
    )
  })
})
