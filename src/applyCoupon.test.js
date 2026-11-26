import { expect, test } from 'vitest'
import { applyCoupon } from './applyCoupon.js'

const now = new Date('2026-06-01T12:00:00+07:00')

test('KU-02: KOPI20 — subtotal 150000 mendapat potongan 30000', () => {
  const r = applyCoupon(150_000, 'KOPI20', now)
  expect(r.accepted).toBe(true)
  expect(r.discount).toBe(30_000)
})

test('KU-02: KOPI20 — subtotal 99999 ditolak (di bawah minimum)', () => {
  const r = applyCoupon(99_999, 'KOPI20', now)
  expect(r.accepted).toBe(false)
  expect(r.discount).toBe(0)
})

test('KU-02: KOPI20 — nilai batas 100000 diterima (BVA)', () => {
  const r = applyCoupon(100_000, 'KOPI20', now)
  expect(r.accepted).toBe(true)
  expect(r.discount).toBe(20_000)
})

test('KU-02: KOPI20 — cap Rp50.000 diterapkan (subtotal 300.000 tetap potongan 50.000)', () => {
  const r = applyCoupon(300_000, 'KOPI20', now)
  expect(r.accepted).toBe(true)
  expect(r.discount).toBe(50_000)
})

test('KU-02: kedaluwarsa — 1 Jan 2027 ditolak', () => {
  const later = new Date('2027-01-01T00:00:00+07:00')
  const r = applyCoupon(150_000, 'KOPI20', later)
  expect(r.accepted).toBe(false)
  expect(r.discount).toBe(0)
})

