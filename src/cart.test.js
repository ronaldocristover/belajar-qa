import { expect, test } from 'vitest'
import { addToCart, updateQty } from './cart.js'

const tumbler = { id: 'tumbler', price: 80_000, stock: 2 }

test('ST-02: qty 2 pada Tumbler stok 2 diterima', () => {
  const result = addToCart([], tumbler, 2)
  expect(result.ok).toBe(true)
  expect(result.cart[0]).toEqual({ productId: 'tumbler', price: 80_000, qty: 2 })
})

test('ST-02: qty 3 pada Tumbler stok 2 ditolak, keranjang tetap kosong', () => {
  const result = addToCart([], tumbler, 3)
  expect(result.ok).toBe(false)
  expect(result.cart).toEqual([])
})

test('ST-03: update qty menjadi 0 menghapus baris', () => {
  const cart = [{ productId: 'tumbler', price: 80_000, qty: 1 }]
  const r = updateQty(cart, tumbler, 0)
  expect(r.ok).toBe(true)
  expect(r.removed).toBe(true)
  expect(cart).toEqual([])
})

