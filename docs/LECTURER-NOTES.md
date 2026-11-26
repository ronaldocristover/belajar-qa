# Catatan Dosen — Bug Tanam (JANGAN dibagikan ke mahasiswa)

Cabang `fix` berisi implementasi benar dan suite referensi (unit, API, E2E) semuanya hijau.
Cabang `buggy` menanam bug inti berikut, tanpa komentar petunjuk di kode publik:

| ID | Cacat | Modul/tempat | Teknik / lapisan yang menangkap | Gejala tes | Perbaikan rujukan |
|---|---|---|---|---|---|
| L1 | Cap potongan Rp50.000 tidak diterapkan (20% mentah) | `src/applyCoupon.js` (pada buggy: abaikan `cap`) | BVA cap KU‑02 (unit) | 6 × Tubruk (Rp300.000) memotong Rp60.000 | Terapkan `Math.min(subtotal * rate, cap)` |
| L2 | Ongkir dihitung setelah potongan, bukan dari subtotal | `src/pricing.js` atau komposisi di checkout pada buggy | Tabel keputusan CK‑02 + KU‑02 (unit/API) | 3 × Tubruk + `KOPI20`: ongkir Rp20.000 (seharusnya 0), total Rp140.000 | `computeShipping(subtotal /* sebelum kupon */)` |
| L3 | `updateQty(0)` tidak menghapus baris | `src/cart.js` (pada buggy: abaikan penghapusan) | EP ST‑03 (unit/API) | Baris qty=0 tertinggal | Jika `qty === 0` ⇒ hapus baris |
| L7 | Tampilan pakai ambang gratis ongkir Rp100.000 | `src/store.js` → `ui.displayFreeShippingThreshold` dipasang 100_000 hanya di buggy, tampilan di `src/view.js` | E2E (tampilan), BVA di 100k | 2 × Tubruk tanpa kupon: halaman menampilkan ongkir Rp0 / total Rp100.000, padahal domain ongkir Rp20.000 | Samakan ambang tampilan dengan domain (150_000) |

Catatan:
- Bug kuliah (minimum kupon `>` vs `>=`, stok di `addToCart`, total tampilan lupa potongan) SUDAH DIPERBAIKI di cabang `buggy` ini — supaya demo kuliah tetap hijau di starter lab.
- Bug cadangan L4–L6 TIDAK ditanam di starter ini. Jika kelak diaktifkan, tanam di cabang privat dosen atau di belakang bendera tersembunyi; uraikan hanya di dokumen ini.

## Cakupan suite referensi (cabang `fix`)
- Unit:
  - KU‑02 min & cap, tanggal kedaluwarsa
  - CK‑02/CK‑03 ongkir & komposisi total
  - ST‑02/3 stok, `updateQty(0)` → hapus
- API:
  - 3 × Tubruk + `KOPI20` → ongkir 0, total 120.000
  - Ubah qty ke 0 menghapus baris
- E2E (Chromium):
  - 2 × Tubruk tanpa kupon → ongkir 20.000, total 120.000

