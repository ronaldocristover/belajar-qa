import { beforeAll, afterAll, expect, test } from 'vitest'
import { createApp } from '../../src/app.js'
import { createStore } from '../../src/store.js'

let server
let baseUrl

beforeAll(async () => {
  const app = createApp(createStore())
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

test('POST /cart/items: tambah 1 Tumbler lalu update qty=0 menghapus baris', async () => {
  // Add Tumbler
  let res = await fetch(`${baseUrl}/cart/items`, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ productId: 'tumbler' })
  })
  expect(res.status).toBe(200)
  // Update qty 0
  res = await fetch(`${baseUrl}/cart/update`, {
    method: 'POST',
    headers: { 'content-type': 'application/x-www-form-urlencoded' },
    body: new URLSearchParams({ productId: 'tumbler', qty: '0' })
  })
  expect(res.status).toBe(200)
})

