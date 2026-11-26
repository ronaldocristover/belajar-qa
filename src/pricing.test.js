import { expect, test } from 'vitest'
import { computeShipping, computeSubtotal, computeTotal } from './pricing.js'

test('CK-02: gratis ongkir pada subtotal 150000', () => {
  expect(computeShipping(150_000)).toBe(0)
})

test('CK-02: ongkir 20000 pada subtotal 100000', () => {
  expect(computeShipping(100_000)).toBe(20_000)
})

test('CK-03: total = subtotal - discount + shipping (diskon dibatasi subtotal)', () => {
  const subtotal = 100_000
  const shipping = 20_000
  const discount = 150_000 // dibatasi ke subtotal
  expect(computeTotal({ subtotal, discount, shipping })).toBe(20_000)
})

test.todo('CK-02 + KU-02: threshold ongkir dilihat dari subtotal sebelum kupon')

