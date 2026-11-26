function isValidInteger(n) {
  return Number.isInteger(n)
}

export function addToCart(cart, product, qty) {
  if (!isValidInteger(qty) || qty < 1) {
    return { ok: false, reason: 'qty-invalid', cart }
  }
  const existing = cart.find((l) => l.productId === product.id)
  const finalQty = (existing ? existing.qty : 0) + qty
  if (finalQty > product.stock) {
    return { ok: false, reason: 'exceeds-stock', cart }
  }
  if (existing) {
    existing.qty = finalQty
  } else {
    cart.push({ productId: product.id, qty, price: product.price })
  }
  return { ok: true, cart }
}

export function updateQty(cart, product, qty) {
  if (!isValidInteger(qty) || qty < 0) {
    return { ok: false, reason: 'qty-invalid', cart }
  }
  const existing = cart.find((l) => l.productId === product.id)
  if (!existing) return { ok: false, reason: 'not-in-cart', cart }
  // ST-03: qty = 0 means remove the line
  if (qty === 0) {
    const idx = cart.indexOf(existing)
    cart.splice(idx, 1)
    return { ok: true, removed: true, cart }
  }
  if (qty > product.stock) {
    return { ok: false, reason: 'exceeds-stock', cart }
  }
  existing.qty = qty
  return { ok: true, cart }
}

