import { describe, expectTypeOf, it } from 'vitest'
import { toEntity } from './entity'
import { fakeRequest } from './fake-request'
import type { Entity, Link } from './types'

interface SecurityOrder {
  id: string
}

describe('toEntity types', () => {
  it('infers typed links from provided link keys', () => {
    const entity = toEntity(
      fakeRequest(),
      { id: '1' },
      {
        cancel: '/orders/1/cancel',
        replace: '/orders/1/replace',
      }
    )

    expectTypeOf(entity).toEqualTypeOf<
      Entity<SecurityOrder, 'cancel' | 'replace'>
    >()
    expectTypeOf(entity.links.cancel).toEqualTypeOf<Link>()
    expectTypeOf(entity.links.replace).toEqualTypeOf<Link>()
  })

  it('can be assigned to a generated response-shaped entity type', () => {
    const entity: Entity<SecurityOrder, 'cancel' | 'replace'> = toEntity(
      fakeRequest(),
      { id: '1' },
      { cancel: '/orders/1/cancel', replace: '/orders/1/replace' }
    )

    expectTypeOf(entity.links.self).toEqualTypeOf<Link>()
  })
})
