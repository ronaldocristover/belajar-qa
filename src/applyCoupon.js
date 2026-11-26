const KOPI20 = {
  code: 'KOPI20',
  minSubtotal: 100_000,
  rate: 0.2,
  cap: 50_000,
  // Asia/Jakarta (UTC+7)
  expiresAt: new Date('2026-12-31T23:59:59+07:00')
}

export function applyCoupon(subtotal, code, now) {
  if (code !== KOPI20.code) {
    return { accepted: false, discount: 0, reason: 'code-invalid' }
  }
  if (now > KOPI20.expiresAt) {
    return { accepted: false, discount: 0, reason: 'expired' }
  }
  if (subtotal >= KOPI20.minSubtotal) {
    const raw = Math.floor(subtotal * KOPI20.rate)
    // BUG L1 (cap tidak diterapkan)
    const discount = raw
    return { accepted: true, discount }
  }
  return { accepted: false, discount: 0, reason: 'min-not-met' }
}

export function getCouponMeta() {
  return { ...KOPI20 }
}

