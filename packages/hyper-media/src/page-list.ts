import { assertRequest } from './request'
import type {
  Entity,
  Link,
  PageLinks,
  PageListEntity,
  PageMeta,
  RequestLike,
} from './types'
import { resolveUrl } from './url'

/**
 * Builds only the navigation links for a page-based list, for lists that
 * wrap their own envelope.
 *
 * Hrefs are resolved with {@link resolveUrl}, so they are absolute. Every
 * existing query param such as filters is kept, and `page` and `pageSize`
 * are set to the given values. `prev` is absent on the first page, `next` is
 * absent on the last page, and `last` is at least page 1 when `total` is 0.
 *
 * @param req - The request, used to construct public-facing URLs.
 * @param page - Current page number (1-based).
 * @param pageSize - Number of items per page.
 * @param total - Total number of items across all pages.
 * @returns A {@link PageLinks} with self, first, last, and optional prev/next links.
 */
export const toPageLinks = (
  req: RequestLike,
  { page, pageSize, total }: PageMeta
): PageLinks => {
  assertRequest(req)
  const lastPage = Math.max(1, Math.ceil(total / pageSize))

  const buildLink = (p: number): Link => ({
    method: 'GET',
    href: resolveUrl(req, buildPageUrl(req, p, pageSize)),
  })

  return {
    self: { method: 'GET', href: resolveUrl(req) },
    first: buildLink(1),
    last: buildLink(lastPage),
    ...(page > 1 && { prev: buildLink(page - 1) }),
    ...(page < lastPage && { next: buildLink(page + 1) }),
  }
}

/**
 * Wraps a pre-mapped list of entities in a page-based pagination envelope.
 *
 * prev is absent on the first page, next is absent on the last page.
 * All existing query params such as filters are preserved and merged with
 * pagination params.
 *
 * @param req - The request, used to construct public-facing URLs.
 * @param data - Pre-mapped entities, each wrapped with {@link toEntity}.
 * @param page - Current page number (1-based).
 * @param pageSize - Number of items per page.
 * @param total - Total number of items across all pages.
 * @returns A {@link PageListEntity} with `meta` and self, first, last, and optional prev/next links.
 *
 * @example
 * const entity = toPageListEntity(
 *   req,
 *   orders.map((o) => toEntity(req, o, { self: `./orders/${o.id}` })),
 *   page,
 *   pageSize,
 *   total
 * )
 */
export const toPageListEntity = <T, E extends Entity<T>>(
  req: RequestLike,
  data: E[],
  page: number,
  pageSize: number,
  total: number
): PageListEntity<T> => {
  assertRequest(req)
  return {
    data,
    meta: { page, pageSize, total },
    links: toPageLinks(req, { page, pageSize, total }),
  }
}

/**
 * Builds a page navigation URL by merging the page and page size into the
 * current request's query params, preserving any existing params such as filters.
 *
 * @param req - The request.
 * @param page - The page number to navigate to.
 * @param pageSize - Number of items per page.
 * @returns A path-relative URL with page and pageSize query params merged in.
 */
const buildPageUrl = (
  req: RequestLike,
  page: number,
  pageSize: number
): string => {
  const [path, queryString] = req.originalUrl.split('?')
  const params = new URLSearchParams(queryString)
  params.set('page', String(page))
  params.set('pageSize', String(pageSize))
  return `${path}?${params.toString()}`
}
