## Praktikum P2 — Functional Test: Toko Kopi Kampus

Repo starter untuk praktikum Pertemuan 2 (Pemrograman Terapan, Universitas Kristen Maranatha). Mahasiswa mem‑fork repo ini, menulis tes (unit, API, E2E), menemukan defect yang ditanam, boleh memperbaiki (opsional), dan menulis laporan defect. Teks dan nada ramah, berbahasa Indonesia.

### Stack
- Node 22 LTS (>= 22.12.0)
- Express 5 (ESM)
- Data di memori
- Vitest untuk tes unit + API (API: `app.listen(0)` + `fetch` bawaan Node)
- Playwright Test (hanya `chromium`) untuk E2E — `e2e/`, `webServer` menyalakan `npm run start`, `reuseExistingServer: !process.env.CI`

### Menyalakan proyek (dokumentasi resmi, 27 Nov 2026)
```bash
node -v                  # harap v22.12.0 atau lebih baru
npm ci                   # atau npm install pada mesin pertama
npx playwright install   # sebelum menjalankan E2E (Linux: --with-deps jika perlu)

npx vitest run
npx playwright test e2e/checkout-ongkir.spec.js --project=chromium
# lihat peramban:
npx playwright test e2e/checkout-ongkir.spec.js --project=chromium --headed
```

### Cara fork, kloning, commit, push
1) Di GitHub.com: buka repo starter publik ini, klik Fork → Create fork (ke akun sendiri).  
2) Kloning fork (bukan repo dosen):
```bash
git clone https://github.com/USERNAME/toko-kopi-kampus-lab-p2.git
cd toko-kopi-kampus-lab-p2
git remote -v  # origin harus URL fork sendiri
```
3) Kerjakan tugas di cabang default fork (`main`). Lalu:
```bash
git add lembar/ src/ tests/ e2e/
git commit -m "tes: cap kupon KU-02"
git push -u origin main
```
Kirim **URL fork** lewat LMS / formulir pada tenggat yang diumumkan dosen. PR ke upstream opsional (penanda), **tidak akan di-merge**.

### Aturan & data (ringkas)
- Katalog:
  - Tubruk Rp50.000 stok 10
  - Susu Botol Rp25.000 stok 5
  - Tumbler Rp80.000 stok 2
- Kupon `KOPI20`: potongan 20% cap Rp50.000, minimum Rp100.000, berlaku s.d. 31 Des 2026 (zona `Asia/Jakarta`). Satu kupon per pesanan; satu kode sekali per akun.
- Minimum checkout Rp50.000.
- Ongkir Rp20.000; gratis jika subtotal (sebelum kupon) ≥ Rp150.000.
- Stok/kuota berubah hanya setelah pembayaran BERHASIL.
- Akun semaian: `siswa@kampus.test`.

Detail lengkap ada di `lembar/SPEC.md`.

### Folder penting
- `src/` — aplikasi Express 5 + domain (keranjang, kupon, harga), halaman dirender server.
- `src/**/*.test.js` — tes unit.
- `tests/api/` — tes API (Vitest, `listen(0)` + `fetch`).
- `e2e/` — tes E2E Playwright (hanya chromium).
- `lembar/` — template kasus uji, laporan defect, asumsi KU‑06, dan README pengumpulan.

### Perintah Playwright (konfigurasi resmi)
`playwright.config.js`:
- `testDir: 'e2e'`
- `projects: [{ name: 'chromium', ...}]`
- `webServer: { command: 'npm run start', url: 'http://localhost:3000', reuseExistingServer: !process.env.CI }`

### Reset lab (untuk E2E)
Jalankan server dengan `LAB_RESET=1` agar endpoint `POST /lab/reset` aktif dan data kembali ke keadaan awal:
```bash
LAB_RESET=1 npm run start
```
Tes E2E memanggil endpoint ini di awal (jika aktif).

### `.gitignore` & lockfile
Repo ini mengabaikan `node_modules/`, `coverage/`, `playwright-report/`, `test-results/`, dsb. `package-lock.json` disertakan dan wajib ikut saat dikumpulkan.

### Rubrik & pengumpulan
Lihat `lembar/README-PENGUMPULAN.md` untuk identitas, versi tool (`node -v`, `npx vitest --version`, `npx playwright --version`), cara menjalankan, dan status tes. Yang dikumpulkan: kasus uji, tes unit, satu tes API, satu alur E2E, laporan defect (paling sedikit satu), asumsi KU‑06. Nilai tenggat dilihat dari **aktivitas push** di GitHub fork.

Selamat berburu defect! Tes yang gagal karena aturan benar‑benar dilanggar dapat dinilai tinggi jika laporannya jelas. Jangan menghapus assertion supaya hijau 🙂

# belajar-qa
