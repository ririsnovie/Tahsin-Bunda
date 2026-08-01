# Absensi & Tagihan Kelas

Aplikasi pendataan pertemuan kelas dan pembuatan teks tagihan WhatsApp.

## Cara deploy ke GitHub Pages

1. **Buat repository baru di GitHub**
   - Buka github.com → tombol hijau "New" → beri nama repo, misalnya `absensi-kelas` → Create repository.

2. **Sesuaikan `vite.config.js`**
   - Buka file `vite.config.js`, ganti `NAMA_REPO` dengan nama repo yang barusan dibuat.
   - Contoh: kalau nama repo `absensi-kelas`, jadi `base: "/absensi-kelas/"`.

3. **Upload project ke GitHub**
   - Kalau belum punya Git di komputer, install dulu dari git-scm.com.
   - Buka terminal di folder project ini, jalankan:
     ```
     git init
     git add .
     git commit -m "Aplikasi absensi & tagihan kelas"
     git branch -M main
     git remote add origin https://github.com/USERNAME_KAMU/NAMA_REPO.git
     git push -u origin main
     ```
   - Ganti `USERNAME_KAMU` dan `NAMA_REPO` sesuai punya kamu.
   - Alternatif tanpa terminal: buka repo di GitHub → "Add file" → "Upload files" → drag semua file & folder project ini (kecuali `node_modules`).

4. **Install dependency & deploy**
   - Di terminal, folder project ini, jalankan:
     ```
     npm install
     npm run deploy
     ```
   - Perintah ini otomatis build aplikasi dan mempublikasikannya ke branch `gh-pages`.

5. **Aktifkan GitHub Pages**
   - Di halaman repo GitHub → Settings → Pages.
   - Di "Branch", pilih `gh-pages` dan folder `/ (root)` → Save.
   - Tunggu 1-2 menit, situs akan aktif di:
     `https://USERNAME_KAMU.github.io/NAMA_REPO/`

## Catatan penting

- Data yang diinput (peserta, pertemuan, tarif) disimpan di `localStorage` browser
  masing-masing perangkat. Artinya data **tidak otomatis tersinkron** antar HP/laptop
  yang berbeda, dan bisa hilang kalau cache browser dibersihkan.
- Cocok dipakai sendiri di satu perangkat. Kalau nanti butuh data yang sama bisa
  diakses dari banyak perangkat (misalnya kamu input di laptop, dilihat juga dari HP),
  perlu ditambahkan backend/database — kalau perlu, aku bisa bantu siapkan.

## Development lokal (opsional)

```
npm install
npm run dev
```
Buka `http://localhost:5173` di browser.
