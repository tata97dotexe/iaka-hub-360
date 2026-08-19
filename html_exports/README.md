# 🌐 Panduan Pengambilan & Ekspor HTML Website IAKA HUB 360°

Dokumen ini menjelaskan **3 cara praktis** untuk mengambil kode HTML seluruh halaman website IAKA HUB 360° untuk keperluan presentasi UI/UX, import ke Figma/Stitch, atau arsip offline.

---

## Cara 1: Mengambil HTML Langsung dari Browser (Paling Cepat & Presisi)

Karena aplikasi berjalan di React / Next.js (`http://localhost:3000`), HTML dirender secara dinamis oleh browser. Anda bisa mengambil HTML lengkap per halaman dengan cara berikut:

1. **Buka Halaman yang Diinginkan**:
   - Beranda Publik: `http://localhost:3000/`
   - Form Submit Proposal: Login sebagai Inovator (`Andi Pratama`) -> Masuk menu **Submit Proposal**
   - Penilaian & 16 Besar: Login sebagai Juri (`Dr. Hendro`) -> Masuk menu **Penilaian & Pemenang**
   - Master Data: Login sebagai Admin IT (`Fajar Nugraha`) -> Masuk menu **Master Data & Sync**
2. **Cara Simpan Halaman Penuh**:
   - Tekan **`Ctrl + S`** (Windows) pada browser.
   - Pada pilihan *Save as type*, pilih **`Webpage, Single File (*.mhtml / *.html)`** atau **`Webpage, Complete`**.
   - Klik **Save**. Browser akan menyimpan file HTML beserta seluruh CSS dan gambarnya.
3. **Cara Copy Kode HTML (Outer HTML)**:
   - Tekan tombol **`F12`** (Inspect Element) pada browser.
   - Pada tab **Elements**, klik kanan pada baris paling atas yaitu tag `<html>`.
   - Pilih **Copy** -> **Copy outerHTML**.
   - Paste kode tersebut ke dalam file `.html` atau ke editor UI/UX Anda.

---

## Cara 2: Ekspor Single Page Application (Vite / Static HTML)

Proyek ini telah dilengkapi konfigurasi Vite untuk build statis:
1. Jalankan perintah di terminal:
   ```bash
   npm run vite:build
   ```
2. Seluruh file HTML, CSS terkompresi, dan bundle JavaScript akan otomatis dihasilkan di dalam folder:
   `c:\Antigravity\iaka_hub_360\dist\`

---

## Cara 3: Menggunakan File Standalone Preview HTML

File standalone HTML preview siap pakai dapat diakses langsung pada folder `html_exports/` untuk melihat representasi visual tanpa perlu menjalankan server.
