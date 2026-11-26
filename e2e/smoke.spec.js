import { test, expect } from '@playwright/test'

test('Halaman toko terbuka', async ({ page, request }) => {
  await request.post('/lab/reset').catch(() => {})
  await page.goto('/')
  await expect(page.getByRole('heading', { name: 'Toko Kopi Kampus' })).toBeVisible()
})

