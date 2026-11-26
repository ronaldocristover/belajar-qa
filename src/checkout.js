import { computeSubtotal, computeShipping, computeTotal } from './pricing.js'
import { applyCoupon, getCouponMeta } from './applyCoupon.js'

export function getAccountUsedCoupons(store, email) {
  if (!store.usedCouponsByAccount.has(email)) {
    store.usedCouponsByAccount.set(email, new Set())
  }
  return store.usedCouponsByAccount.get(email)
}

export function evaluateOrder(store) {
  const subtotal = computeSubtotal(store.cart)
  const coupon = store.coupon?.accepted
    ? store.coupon
    : { accepted: false, discount: 0 }
  // BUG L2 (ongkir dihitung setelah potongan, seharusnya dari subtotal sebelum kupon)
  const shipping = computeShipping(subtotal - coupon.discount)
  const total = computeTotal({ subtotal, discount: coupon.discount, shipping })
  return { subtotal, discount: coupon.discount, shipping, total }
}

export function canCheckout(store) {
  // CK-01: checkout min order based on subtotal before discount
  const subtotal = computeSubtotal(store.cart)
  return subtotal >= 50_000
}

export function tryApplyCoupon(store, code) {
  // KU-03: one code per order; reject if a code is already attached
  if (store.coupon?.accepted) {
    return { attached: false, reason: 'one-per-order' }
  }
  const used = getAccountUsedCoupons(store, store.user.email)
  if (used.has(code)) {
    return { attached: false, reason: 'already-used' }
  }
  const subtotal = computeSubtotal(store.cart)
  const result = applyCoupon(subtotal, code, store.now)
  if (result.accepted) {
    store.coupon = { code, accepted: true, discount: result.discount }
    return { attached: true }
  } else {
    // keep coupon null if rejected
    store.coupon = null
    return { attached: false, reason: result.reason || 'invalid' }
  }
}

export function finalizePayment(store, { succeed = true } = {}) {
  if (!canCheckout(store)) {
    return { ok: false, reason: 'min-order' }
  }
  // Verify stock before payment
  for (const line of store.cart) {
    const product = store.products.find((p) => p.id === line.productId)
    if (!product) return { ok: false, reason: 'product-missing' }
    if (line.qty > product.stock) {
      return { ok: false, reason: 'exceeds-stock' }
    }
  }
  if (!succeed) {
    // CK-06: on failure, do not change stock or coupon usage
    return { ok: false, reason: 'payment-failed' }
  }
  // CK-05: on success, decrement stock and mark coupon used, then clear cart
  for (const line of store.cart) {
    const product = store.products.find((p) => p.id === line.productId)
    product.stock -= line.qty
  }
  if (store.coupon?.accepted) {
    const meta = getCouponMeta()
    const used = getAccountUsedCoupons(store, store.user.email)
    used.add(meta.code)
  }
  store.cart = []
  store.coupon = null
  return { ok: true }
}

