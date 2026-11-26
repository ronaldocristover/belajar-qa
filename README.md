## Praktikum P2 — Functional Test: Toko Kopi Kampus

Halo! Ini repo starter untuk praktikum Pertemuan 2 (Pemrograman Terapan, UK Maranatha). Kamu akan:
- fork repo ini,
- menulis tes (unit, API, E2E),
- menemukan dan melaporkan defect,
- boleh memperbaiki (opsional), tetapi tetap wajib menulis laporan defect.

Semua instruksi ramah pemula dan berbahasa Indonesia.

Jika ingin langsung mulai, buka: PANDUAN-MAHASISWA.md

### Prasyarat
- Node.js 22 LTS (≥ 22.12.0)
- Git terpasang dan sudah bisa login ke GitHub
- Akun GitHub aktif

### Langkah 1 — Fork dan clone
1) Buka halaman repo ini di GitHub, klik Fork → Create fork (ke akunmu).  
2) Kloning fork (bukan repo dosen):
```bash
git clone https://github.com/USERNAME/toko-kopi-kampus-lab-p2.git
cd toko-kopi-kampus-lab-p2
git remote -v  # pastikan origin = URL fork sendiri
```

### Langkah 2 — Install dan siapkan Playwright
```bash
node -v                  # pastikan ≥ v22.12.0
npm ci                   # install dep
npx playwright install chromium   # unduh browser Chromium
# (Linux) Jika ada pustaka sistem yang kurang:
# npx playwright install --with-deps chromium
```

### Langkah 3 — Menyalakan aplikasi dan menjalankan tes
- Jalankan tes unit + API (Vitest):
```bash
npx vitest run
```
- Jalankan tes E2E (Playwright, Chromium):
```bash
npx playwright test --project=chromium
```
- Menyalakan aplikasi secara manual (opsional, untuk lihat halaman):
```bash
npm run start
# buka http://localhost:3000
```
- Reset data untuk E2E (opsional):
```bash
LAB_RESET=1 npm run start   # aktifkan endpoint POST /lab/reset
```

### Aturan & data ringkas (detail di lembar/SPEC.md)
- Katalog: Tubruk Rp50.000 (stok 10), Susu Botol Rp25.000 (stok 5), Tumbler Rp80.000 (stok 2)
- Kupon `KOPI20`: 20% cap Rp50.000, minimum Rp100.000, berlaku s.d. 31 Des 2026 (Asia/Jakarta), satu kupon per pesanan, satu kode sekali per akun
- Minimum checkout Rp50.000
- Ongkir Rp20.000; gratis jika subtotal (sebelum kupon) ≥ Rp150.000
- Stok/kuota berubah hanya setelah pembayaran BERHASIL
- Akun semaian: `siswa@kampus.test`

### Tugas kamu (ringkas)
- Wajib (dikerjakan di kelas + take‑home):
  - Turunkan kasus uji dari klausul (pakai template di lembar/TEMPLATE-KASUS-UJI.md)
  - Tes unit (Vitest) — minimal 3 tes
  - Satu tes API (Vitest + fetch ke listen(0))
  - Satu alur E2E Playwright (Chromium)
  - Laporan defect — minimal 1 (pakai lembar/TEMPLATE-LAPORAN-DEFECT.md)
  - Tulis asumsi untuk klausul ambigu KU‑06 (lembar/ASUMSI-KU-06.md)
- Pengayaan (opsional, bonus): regresi setelah perbaikan, masa berlaku kupon, transisi keadaan, cakupan, E2E kedua, menguji asumsi KU‑06

Detail tugas dan rubrik lengkap: lihat PANDUAN-MAHASISWA.md dan lembar/README-PENGUMPULAN.md.

### Cara menulis kasus uji dan laporan
- Kasus uji: isi ID, jejak klausul, teknik (EP/BVA/tabel keputusan/transisi), prasyarat, langkah & data, hasil yang diharapkan. Template tersedia di lembar/TEMPLATE-KASUS-UJI.md.
- Laporan defect: isi identitas, lingkungan (versi Node/Vitest/Playwright), langkah reproduksi, hasil diharapkan vs aktual, keparahan, prioritas. Template di lembar/TEMPLATE-LAPORAN-DEFECT.md.
- Kamu BOLEH memperbaiki bug, tetapi tetap WAJIB menulis laporan defect atas temuan.

### Konvensi commit/push
- Satu commit, satu maksud: contoh `tes: api checkout ongkir`, `laporan: defect ongkir`
- Hindari meng‑commit `node_modules/`, `playwright-report/`, `test-results/`, `coverage/` (sudah di .gitignore)
- Dorong (`push`) berkala ke fork‑mu, jangan menumpuk di menit terakhir

### Pengumpulan & tenggat
- Kirim **URL fork** (contoh: `https://github.com/USERNAME/toko-kopi-kampus-lab-p2`) lewat LMS/formulir
- Bukti tenggat dinilai dari **aktivitas push** di GitHub fork (bukan tanggal di dalam commit)
- PR ke upstream opsional sebagai penanda (tidak akan di‑merge)

### FAQ & kendala umum
- Vitest menolak Node → pastikan Node ≥ 22.12.0
- Playwright gagal meluncurkan browser → jalankan `npx playwright install chromium` (Linux: `--with-deps`)
- Porta 3000 sudah dipakai → matikan proses sebelumnya atau ubah PORT saat start
- Tes E2E gagal padahal angka kelihatan sama → cek format rupiah/spasi; repo ini memakai formatter deterministik
- Tes E2E ikut tersapu `vitest run` → sudah dicegah dengan `include`/`exclude` di `vitest.config.js`
- `git push` ditolak → pastikan kamu meng‑clone FORK sendiri (cek `git remote -v`)
- Actions di fork tidak jalan → normal, harus diaktifkan manual (opsional)

### Struktur folder
- `src/` — aplikasi Express + domain (keranjang, kupon, harga), tampilan server‑side
- `src/**/*.test.js` — tes unit
- `tests/api/` — tes API (Vitest + fetch + listen(0))
- `e2e/` — tes Playwright (Chromium)
- `lembar/` — SPEC dan semua template pengumpulan

Selamat belajar dan selamat berburu defect — tes yang gagal karena aturan benar‑benar dilanggar itu sinyal bernilai, jangan dihapus assertion‑nya 🙂
