## Spesifikasi Toko Kopi Kampus (ringkas)

Catatan: Angka contoh kelas — mengikuti draf kuliah P2 (27 Nov 2026).

### Katalog
| ID | Nama | Tombol | Harga | Stok awal |
|---|---|---|---|---|
| tubruk-250 | Kopi Tubruk 250g | Tubruk | Rp50.000 | 10 |
| susu-botol | Kopi Susu Botol | Susu Botol | Rp25.000 | 5 |
| tumbler | Tumbler | Tumbler | Rp80.000 | 2 |

### Kupon
- Kode: `KOPI20`
- Potongan 20% dari subtotal, maksimum Rp50.000
- Minimum subtotal Rp100.000
- Berlaku s.d. 31 Des 2026 23:59:59 zona `Asia/Jakarta`
- Satu kupon per pesanan; satu kode hanya sekali per akun
- Potongan tidak boleh melebihi subtotal

### Checkout & ongkir
- Minimum checkout Rp50.000 (berbasis subtotal sebelum kupon & ongkir)
- Ongkir Rp20.000; gratis jika subtotal (sebelum kupon) ≥ Rp150.000
- Total = subtotal − potongan + ongkir
- Pembayaran di-simulasikan
- Jika pembayaran BERHASIL: stok berkurang, kupon tercatat terpakai, keranjang kosong
- Jika pembayaran GAGAL: stok & kupon tidak berubah

### Akun
- Akun semaian: `siswa@kampus.test` (login disederhanakan; halaman sudah dalam sesi)

