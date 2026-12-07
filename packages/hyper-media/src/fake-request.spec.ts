import { describe, expect, it } from 'vitest'
import { fakeRequest } from './fake-request'

describe('fakeRequest', () => {
  it('builds a request-like object with forwarded headers', () => {
    const req = fakeRequest({
      host: 'api.example.com',
      prefix: '/trading/exchange,/v1',
      url: '/orders?status=active',
    })

    expect(req.get('x-forwarded-host')).toBe('api.example.com')
    expect(req.get('x-forwarded-prefix')).toBe('/trading/exchange,/v1')
    expect(req.originalUrl).toBe('/orders?status=active')
  })

  it('looks up headers case-insensitively', () => {
    const req = fakeRequest({
      host: 'api.example.com',
      prefix: '/trading/exchange,/v1',
      url: '/orders',
    })

    expect(req.get('X-Forwarded-Host')).toBe('api.example.com')
    expect(req.get('X-Forwarded-Prefix')).toBe('/trading/exchange,/v1')
  })
})
