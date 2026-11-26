## Panduan Mahasiswa — Praktikum P2 Functional Test

Dokumen langkah‑demi‑langkah untuk pemula. Ikuti dari atas ke bawah.

### 0) Prasyarat
- Node.js 22 LTS (≥ 22.12.0) → cek dengan `node -v`
- Git terpasang dan bisa login ke GitHub (HTTPS/SSH/gh)
- Akun GitHub aktif

### 1) Fork dan clone
1. Buka repo starter ini di GitHub → klik **Fork** → **Create fork** (ke akunmu).
2. Kloning FORK (bukan repo dosen):
```bash
git clone https://github.com/USERNAME/toko-kopi-kampus-lab-p2.git
cd toko-kopi-kampus-lab-p2
git remote -v   # pastikan origin = URL forkmu
```

### 2) Install dependensi dan Playwright
```bash
node -v                   # harus ≥ v22.12.0
npm ci                    # install dep (gunakan npm install hanya jika perlu)
npx playwright install chromium
# Linux: jika ada pustaka sistem kurang → npx playwright install --with-deps chromium
```

### 3) Menjalankan tes
- Tes unit + API (Vitest):
```bash
npx vitest run
```
- Tes E2E (Playwright, Chromium):
```bash
npx playwright test --project=chromium
# Lihat peramban: tambah --headed
```

Tips reset data untuk E2E:
```bash
LAB_RESET=1 npm run start   # mengaktifkan POST /lab/reset
```

### 4) Tugas kamu
Wajib (di kelas + take‑home):
1. Turunkan **kasus uji** dari klausul toko (pakai teknik EP/BVA/tabel keputusan/transisi). Isi template di `lembar/TEMPLATE-KASUS-UJI.md` (≥ 4 kasus; ada partisi tidak valid & nilai batas).
2. **Tes unit** (Vitest) — minimal 3 tes yang berjalan hijau atau merah (merah karena pelanggaran aturan itu baik sebagai temuan).
3. **Tes API** — 1 tes bermakna (`app.listen(0)` + `fetch`).
4. **Tes E2E** — 1 alur Playwright (Chromium) yang menguji aturan yang terlihat di UI.
5. **Laporan defect** — minimal 1, atau “tidak ditemukan” yang jujur + daftar tes yang dijalankan (pakai `lembar/TEMPLATE-LAPORAN-DEFECT.md`).
6. **Asumsi KU‑06** — 1 paragraf di `lembar/ASUMSI-KU-06.md`.

Pengayaan (opsional, bonus):
- G: Perbaiki 1 bug → jalankan regresi (buktikan tes yang dulu merah jadi hijau dan yang lain tetap hijau).
- H: Tes masa berlaku kupon (masih berlaku vs kedaluwarsa, tanpa mengubah jam mesin).
- I: Transisi keadaan (stok/kupon setelah bayar).
- J: Cakupan kode (`npx vitest run --coverage`) + refleksi singkat.
- K: E2E kedua (alur lain).
- L: Uji asumsi KU‑06 jika ada tuasnya.

Detail klausul dan angka: `lembar/SPEC.md`.

### 5) Menulis kasus uji
Isi elemen berikut (lihat template):
- ID (mis. `TC-ONG-02`)
- Jejak klausul (mis. `CK-02`, `KU-02`)
- Teknik (EP/BVA/tabel keputusan/transisi/pengalaman)
- Prasyarat (akun, isi keranjang, stok, tanggal/zona toko)
- Langkah & data (kode, qty, tombol, request API)
- Hasil yang diharapkan (pesan, total, ongkir, stok, status kupon, kode status HTTP)
- Kondisi akhir (opsional)

### 6) Menulis laporan defect
Isi (lihat template):
- Identitas unik & judul ringkas
- Lingkungan: `node -v`, `npx vitest --version`, `npx playwright --version`
- Jejak ke kasus uji
- Langkah reproduksi
- Hasil diharapkan vs aktual
- Keparahan & prioritas
- Status dan rujukan

Catatan: Kamu BOLEH memperbaiki bug. Namun laporan defect TETAP WAJIB ada.

### 7) Konvensi commit/push
- Pesan commit singkat & jelas: `tes: api checkout`, `laporan: defect ongkir`
- Jangan commit `node_modules/`, `playwright-report/`, `test-results/`, `coverage/`
- Push berkala ke fork sendiri (bukti tenggat dinilai dari push)

### 8) Pengumpulan & tenggat
- Kirim **URL fork** (contoh `https://github.com/USERNAME/toko-kopi-kampus-lab-p2`) lewat LMS/formulir.
- Tenggat dinilai dari **aktivitas push** di GitHub (Activity pada fork), bukan tanggal di dalam commit.
- PR opsional sebagai penanda; PR tidak akan di‑merge.

### 9) FAQ / Troubleshooting
- “Vitest menolak Node” → Upgrade ke Node ≥ 22.12.0.
- “Playwright gagal meluncurkan Chromium” → `npx playwright install chromium` (Linux: `--with-deps`).
- “Port 3000 sudah dipakai” → matikan proses lama atau set `PORT` lain.
- “Angka kelihatan sama tapi assertion E2E gagal” → cek format rupiah/spasi; repo ini pakai formatter deterministik.
- “Tes E2E ikut tersapu vitest run” → sudah diatur exclude pada `vitest.config.js`.
- “git push ditolak” → pastikan meng‑clone FORK sendiri (cek `git remote -v`).
- “GitHub Actions di fork kok tidak jalan?” → default-nya nonaktif, boleh diaktifkan manual (opsional).

Semangat! Fokus pada kualitas kasus uji dan kejelasan laporan. Tes yang gagal dengan alasan yang benar adalah sinyal penting — jangan dihapus assert‑nya agar “hijau semua”. 
