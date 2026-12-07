import { assertRequest } from './request'
import type { Link, RequestLike, Verb } from './types'
import { resolveUrl } from './url'

type LinkBuilder = Record<Lowercase<Verb>, (path: string) => Link>

/**
 * Builds a standalone link whose href is resolved with {@link resolveUrl}.
 * Useful for list-row `self` links, action links and `Location` headers.
 *
 * @param req - The request, used to construct public-facing URLs.
 * @returns A builder with one method per verb: `get`, `post`, `put`, `patch`, `delete`.
 *
 * @example
 * linkTo(req).get('/orders/1')   // { method: 'GET', href: '//api.example.com/v1/orders/1' }
 * linkTo(req).post('./cancel')   // { method: 'POST', href: '//api.example.com/v1/orders/cancel' }
 */
export const linkTo = (req: RequestLike): LinkBuilder => {
  assertRequest(req)
  const toBuilder =
    (method: Verb) =>
    (path: string): Link => ({ method, href: resolveUrl(req, path) })
  return {
    get: toBuilder('GET'),
    post: toBuilder('POST'),
    put: toBuilder('PUT'),
    patch: toBuilder('PATCH'),
    delete: toBuilder('DELETE'),
  }
}

/**
 * Resolves the href of every link with {@link resolveUrl} and drops undefined
 * entries. Other link properties such as `title` are kept.
 *
 * @param req - The request, used to construct public-facing URLs.
 * @param links - Links with root-relative or relative hrefs.
 * @returns The links with absolute hrefs.
 */
export const resolveLinks = (
  req: RequestLike,
  links: Record<string, Link | undefined>
): Record<string, Link> => {
  assertRequest(req)
  const result: Record<string, Link> = {}
  for (const [name, link] of Object.entries(links)) {
    if (link) result[name] = { ...link, href: resolveUrl(req, link.href) }
  }
  return result
}
