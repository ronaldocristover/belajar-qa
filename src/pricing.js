export function computeSubtotal(cart) {
  return cart.reduce((sum, line) => sum + line.price * line.qty, 0)
}

export function computeShipping(subtotalBeforeDiscount) {
  // CK-02: Free shipping when subtotal (before coupon) >= 150_000
  return subtotalBeforeDiscount >= 150_000 ? 0 : 20_000
}

export function computeTotal({ subtotal, discount, shipping }) {
  // CK-03: total = subtotal − discount + shipping; discount cannot exceed subtotal
  const boundedDiscount = Math.min(discount, subtotal)
  return subtotal - boundedDiscount + shipping
}

