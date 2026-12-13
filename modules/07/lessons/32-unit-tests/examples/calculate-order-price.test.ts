import { describe, expect, test } from 'vitest'
import { calculateOrderPrice } from './calculate-order-price.js'

describe('calculateOrderPrice', () => {
  test('does not discount a subtotal below 100 dollars', () => {
    const items = [
      { quantity: 2, unitPriceCents: 2_500 },
      { quantity: 1, unitPriceCents: 4_999 },
    ]

    const price = calculateOrderPrice(items)

    expect(price).toEqual({
      subtotalCents: 9_999,
      discountCents: 0,
      totalCents: 9_999,
    })
  })

  test('discounts a subtotal of exactly 100 dollars', () => {
    const items = [
      { quantity: 2, unitPriceCents: 2_500 },
      { quantity: 1, unitPriceCents: 5_000 },
    ]

    const price = calculateOrderPrice(items)

    expect(price).toEqual({
      subtotalCents: 10_000,
      discountCents: 1_000,
      totalCents: 9_000,
    })
  })
})
