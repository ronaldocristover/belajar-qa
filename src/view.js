import { computeSubtotal, computeShipping, computeTotal } from './pricing.js'

export function formatRupiah(n) {
  const int = Math.floor(n)
  const sign = int < 0 ? '-' : ''
  const s = Math.abs(int).toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.')
  return `${sign}Rp ${s}`
}

export function renderCartPage(store) {
  const { products, cart, coupon, user, ui } = store
  const subtotal = computeSubtotal(cart)
  const discount = coupon?.accepted ? coupon.discount : 0
  // BUG L7: tampilan menghitung ongkir dengan ambang 100.000 (salah),
  // sementara fungsi domain benar memakai 150.000.
  const shipping = subtotal >= 100_000 ? 0 : 20_000
  const total = computeTotal({ subtotal, discount, shipping })

  const productButtons = products
    .map(
      (p) =>
        `<button type="submit" name="productId" value="${p.id}">Tambah ${p.shortName}</button>`
    )
    .join('')

  const freeShipInfo = `Gratis ongkir mulai ${formatRupiah(
    ui.displayFreeShippingThreshold
  )}`

  return `<!doctype html>
<html lang="id">
  <head><meta charset="utf-8"><title>Toko Kopi Kampus</title></head>
  <body>
    <h1>Toko Kopi Kampus</h1>
    <p>Masuk sebagai ${user.email}</p>
    <h2>Katalog</h2>
    <form method="post" action="/cart/items">${productButtons}</form>
    <p>${freeShipInfo}</p>
    <h2>Keranjang</h2>
    <p>Subtotal: ${formatRupiah(subtotal)}</p>
    <form method="post" action="/coupon">
      <label for="kode-kupon">Kode kupon</label>
      <input id="kode-kupon" name="code" type="text">
      <button type="submit">Terapkan kupon</button>
    </form>
    <p>Potongan: ${formatRupiah(discount)}</p>
    <p>Ongkir: ${formatRupiah(shipping)}</p>
    <p>Total bayar: ${formatRupiah(total)}</p>
    <form method="post" action="/checkout">
      <button type="submit">Bayar</button>
    </form>
  </body>
</html>`
}

export function renderReceipt(store, paymentResult) {
  const { cart, coupon } = store
  const subtotal = computeSubtotal(cart)
  const discount = coupon?.accepted ? coupon.discount : 0
  // BUG L7 juga terbawa di struk
  const shipping = subtotal >= 100_000 ? 0 : 20_000
  const total = computeTotal({ subtotal, discount, shipping })
  if (!paymentResult.ok) {
    return `<!doctype html>
<html lang="id">
  <head><meta charset="utf-8"><title>Pembayaran gagal</title></head>
  <body>
    <h1>Pembayaran gagal</h1>
    <p>Alasan: ${paymentResult.reason}</p>
    <a href="/">Kembali</a>
  </body>
</html>`
  }
  return `<!doctype html>
<html lang="id">
  <head><meta charset="utf-8"><title>Struk</title></head>
  <body>
    <h1>Struk</h1>
    <p>Subtotal: ${formatRupiah(subtotal)}</p>
    <p>Potongan: ${formatRupiah(discount)}</p>
    <p>Ongkir: ${formatRupiah(shipping)}</p>
    <p>Total bayar: ${formatRupiah(total)}</p>
    <a href="/">Kembali</a>
  </body>
</html>`
}

