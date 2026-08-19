# IAKA HUB 360° — Repositori Inovasi & Kaizen PERURI (Front-End UI)

Aplikasi Web Terpusat Pengelolaan Inovasi & Kaizen PERURI berbasis React 18, Vite, dan Modern CSS Design System Tokens yang mengimplementasikan seluruh spesifikasi pada `PRD-Repository-IAKA-Peruri.md`.

---

## 🚀 Cara Menjalankan Aplikasi

1. **Instal Dependensi**:
   ```bash
   npm install
   ```

2. **Jalankan Development Server**:
   ```bash
   npm run dev
   ```
   Buka browser di `http://127.0.0.1:3000/`.

3. **Build untuk Produksi**:
   ```bash
   npm run build
   ```

4. **Jalankan dengan Docker**:
   ```bash
   docker compose up -d --build
   ```
   Akses di `http://localhost:8080`.

Panduan lengkap deployment (Docker, Nginx, Vercel, Netlify, CI/CD) tersedia di [DEPLOYMENT.md](file:///c:/Antigravity/iaka_hub_360/DEPLOYMENT.md).

---

## 🏛️ Struktur 10 Modul Top-Level + Submodul 2B

| Modul | Nama Modul | Peran Akses | Deskripsi Utama |
|---|---|---|---|
| **1** | **Dashboard IAKA** | Public Internal | Pencarian repositori tanpa login, filter multi-kategori, ringkasan metadata, dan unduh dokumen resmi *Public Approved*. |
| **2** | **Submit Proposal** | Inovator / Peserta | 2.1 Form pengajuan proposal baru dengan multi-member picker, upload berkas (PDF/PPTX), dan 2.2 Riwayat submission. |
| **2B**| **Monitoring Status** | Inovator (Submodul) | Halaman terpisah visual stepper timeline tahapan lomba, checklist status kelengkapan berkas, dan dialog klarifikasi reviewer. |
| **3** | **Repository IAKA** | Admin & Reviewer | Tabel master repositori, switch hak visibilitas (*Public Approved* vs *Internal Only*), filter tingkat lanjut, dan ekspor data CSV. |
| **4** | **Penilaian & Pemenang** | Admin & Juri | Manajemen rubric kriteria bobot, form input nilai juri mandiri, klasemen nilai Top 10, jadwal presentasi, dan sidang pleno penetapan pemenang. |
| **5** | **Compliance & Similarity** | Admin & Reviewer | Side-by-side dual proposal comparison, similarity gauge (0–100%), NLP matched keywords, dan workflow permintaan klarifikasi. |
| **6** | **Implementation / Replikasi**| Admin Rollout | Monitoring 5 fase rollout (*Planned* ➔ *Pilot* ➔ *Rollout* ➔ *Replicated* ➔ *Closed*), matriks unit asal ke unit penerap, dan verifikasi checklist evidence. |
| **7** | **Laporan & Analisa** | Admin Insight | Visualisasi analitis partisipasi per divisi, komposisi tema inovasi, estimasi benefit finansial vs cost investasi (ROI), dan secure shareable links. |
| **8** | **Arsip Dokumen** | Admin Archive | Penjelajah folder virtual, riwayat versi (*v1.0*, *v2.0*), metadata checksum hash SHA-256, dan recycle bin dengan mekanisme pemulihan. |
| **9** | **Master Data & Sync** | Admin Master | CRUD 8 kelompok data master, Sync Hub simulasi konektor SAP PERURI dengan dry-run, serta disaster recovery backup & restore terkontrol. |
| **10**| **Pengaturan (9 Bagian)** | Admin Config | Satu halaman vertikal dengan sticky mini-navigation menuju tepat 9 bagian wajib (Umum, Workflow, Notifikasi, RBAC, Audit Trail, Email Reminder, Branding, Periode, Template Approval). |

---

## 🎭 Fitur Role Switcher Interaktif (Demo)

Pada pojok kanan atas navbar, tersedia tombol **Peran (Role Switcher)** yang memungkinkan penguji berganti peran secara langsung:
- **🌐 Public Internal (Visitor)**: Akses baca repositori tanpa login.
- **👤 Karyawan / Inovator**: Akses pengajuan proposal & monitoring timeline.
- **👑 Admin / Koordinator IAKA**: Akses penuh ke modul repositori, penilaian, compliance, arsip, master data, dan pengaturan.
- **🔍 Reviewer Compliance**: Akses telaah similarity dan review queue.
- **⚖️ Dewan Juri**: Akses input skor rubric dan jadwal presentasi.
- **⚡ Super Administrator**: Akses penuh termasuk restore data dan konfigurasi teknis.
