import type { RequestLike } from './types'

export interface FakeRequestOptions {
  host?: string
  prefix?: string
  proto?: string
  url?: string
}

/** Builds a minimal request-like object for tests and shared link builders. */
export const fakeRequest = ({
  host = 'api.example.com',
  prefix,
  proto,
  url = '/',
}: FakeRequestOptions = {}): RequestLike => {
  const headers: Record<string, string | undefined> = {
    'x-forwarded-host': host,
    'x-forwarded-prefix': prefix,
    'x-forwarded-proto': proto,
  }

  function get(name: 'set-cookie'): string[] | undefined
  function get(name: string): string | undefined
  function get(name: string): string[] | string | undefined {
    const value = headers[name.toLowerCase()]
    if (name.toLowerCase() === 'set-cookie') {
      return value ? [value] : undefined
    }
    return value
  }

  return {
    get,
    originalUrl: url,
  }
}
