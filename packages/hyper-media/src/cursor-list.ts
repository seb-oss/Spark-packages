import { assertRequest } from './request'
import type {
  CursorListEntity,
  CursorMeta,
  Entity,
  Link,
  RequestLike,
} from './types'
import { resolveUrl } from './url'

/**
 * Builds a cursor navigation URL by merging the cursor and page size into the
 * current request's query params, replacing any existing cursor params.
 *
 * @param req - The request.
 * @param cursor - The cursor value to set.
 * @param cursorParam - Whether this is a next or prev cursor.
 * @param pageSize - Number of items per page.
 * @returns A path-relative URL with cursor and pageSize query params merged in.
 */
const buildCursorUrl = (
  req: RequestLike,
  cursor: string,
  cursorParam: 'nextCursor' | 'prevCursor',
  pageSize: number
): string => {
  const [path, queryString] = req.originalUrl.split('?')
  const params = new URLSearchParams(queryString)
  // Remove both cursor params before setting the new one to avoid duplicates
  params.delete('nextCursor')
  params.delete('prevCursor')
  params.set(cursorParam, cursor)
  params.set('pageSize', String(pageSize))
  return `${path}?${params.toString()}`
}

/**
 * Builds the first-page URL by stripping all cursor and page size params
 * while preserving any other query params such as filters.
 *
 * @param req - The request.
 * @returns A path-relative URL with cursor and pageSize params removed.
 */
const buildFirstUrl = (req: RequestLike): string => {
  const [path, queryString] = req.originalUrl.split('?')
  const params = new URLSearchParams(queryString)
  params.delete('nextCursor')
  params.delete('prevCursor')
  params.delete('pageSize')
  const query = params.toString()
  return query ? `${path}?${query}` : path
}

/**
 * Wraps a pre-mapped list of entities in a cursor-based pagination envelope.
 *
 * @param req - The request, used to construct public-facing URLs.
 * @param data - Pre-mapped entities, each wrapped with {@link toEntity}.
 * @param pageSize - Number of items per page.
 * @param nextCursor - Cursor for the next page. Omit or pass undefined if on the last page.
 * @param prevCursor - Cursor for the previous page. Omit or pass undefined if not supported or on the first page.
 * @returns A {@link CursorListEntity} with self, first, and optional next/prev links.
 *
 * @example
 * const entity = toCursorListEntity(
 *   req,
 *   orders.map((o) => toEntity(req, o, { self: `./orders/${o.id}` })),
 *   10,
 *   'cursor-abc',
 *   'cursor-xyz'
 * )
 */
export const toCursorListEntity = <T, E extends Entity<T>>(
  req: RequestLike,
  data: E[],
  pageSize: number,
  nextCursor?: string | undefined,
  prevCursor?: string | undefined
): CursorListEntity<T> => {
  assertRequest(req)
  const meta: CursorMeta = {
    pageSize,
    ...(nextCursor && { nextCursor }),
    ...(prevCursor && { prevCursor }),
  }

  const toLink = (href: string): Link => ({ method: 'GET', href })

  const links = {
    self: toLink(resolveUrl(req)),
    first: toLink(resolveUrl(req, buildFirstUrl(req))),
    ...(nextCursor && {
      next: toLink(
        resolveUrl(req, buildCursorUrl(req, nextCursor, 'nextCursor', pageSize))
      ),
    }),
    ...(prevCursor && {
      prev: toLink(
        resolveUrl(req, buildCursorUrl(req, prevCursor, 'prevCursor', pageSize))
      ),
    }),
  }

  return { data, meta, links }
}
