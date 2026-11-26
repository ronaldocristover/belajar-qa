import { test, expect } from '@playwright/test'

test('Alur ongkir: 2 × Tubruk tanpa kupon → ongkir Rp 20.000, total Rp 120.000', async ({ page, request }) => {
  // Reset lab store if enabled
  await request.post('/lab/reset').catch(() => {})

  await page.goto('/')
  await page.getByRole('button', { name: 'Tambah Tubruk' }).click()
  await page.getByRole('button', { name: 'Tambah Tubruk' }).click()

  await expect(page.getByText('Ongkir: Rp 20.000')).toBeVisible()
  await expect(page.getByText('Total bayar: Rp 120.000')).toBeVisible()
})

