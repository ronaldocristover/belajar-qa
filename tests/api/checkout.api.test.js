import { beforeAll, afterAll, expect, test } from 'vitest'
import { createApp } from '../../src/app.js'
import { createStore } from '../../src/store.js'

let server
let baseUrl

beforeAll(async () => {
  const store = createStore()
  const app = createApp(store)
  server = app.listen(0)
  await new Promise((resolve, reject) => {
    server.once('listening', resolve)
    server.once('error', reject)
  })
  const { port } = server.address()
  baseUrl = `http://127.0.0.1:${port}`
})

afterAll(async () => {
  await new Promise((resolve, reject) => {
    server.close((err) => (err ? reject(err) : resolve()))
  })
})

test('CK-02 + KU-02: 3×Tubruk + KOPI20 → ongkir 0, total 120000', async () => {
  // Add 3 Tubruk
  for (let i = 0; i < 3; i++) {
    const res = await fetch(`${baseUrl}/cart/items`, {
      method: 'POST',
      headers: { 'content-type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ productId: 'tubruk-250' })
    })
    expect(res.status).toBe(200)
  }
  // Apply coupon
  let res = await fetch(`${baseUrl}/coupon`, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ code: 'KOPI20' })
  })
  expect(res.status).toBe(200)
  // Read computed order JSON
  const orderRes = await fetch(`${baseUrl}/api/order`)
  expect(orderRes.status).toBe(200)
  const body = await orderRes.json()
  expect(body.subtotal).toBe(150_000)
  expect(body.discount).toBe(30_000)
  expect(body.shipping).toBe(0)
  expect(body.total).toBe(120_000)
})

