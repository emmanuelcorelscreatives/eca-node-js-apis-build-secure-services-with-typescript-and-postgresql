export type OrderLine = {
  quantity: number
  unitPriceCents: number
}

export type OrderPrice = {
  subtotalCents: number
  discountCents: number
  totalCents: number
}

const DISCOUNT_THRESHOLD_CENTS = 10_000

export function calculateOrderPrice(lines: OrderLine[]): OrderPrice {
  const subtotalCents = lines.reduce(
    (sum, line) => sum + line.quantity * line.unitPriceCents,
    0,
  )

  const discountCents =
    subtotalCents >= DISCOUNT_THRESHOLD_CENTS
      ? Math.floor(subtotalCents / 10)
      : 0

  return {
    subtotalCents,
    discountCents,
    totalCents: subtotalCents - discountCents,
  }
}
