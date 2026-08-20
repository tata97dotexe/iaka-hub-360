# Panduan Deployment & Arsitektur Fullstack IAKA HUB 360°

## 1. Arsitektur Teknologi

- **Frontend**: Next.js (App Router), React 18, Vanilla CSS Design System, Lucide Icons.
- **Backend API**: Next.js API Route Handlers (`src/app/api/*`) dengan koneksi langsung ke Prisma ORM.
- **Database**:
  - **Lokal / Development**: SQLite (`file:./dev.db`) — Zero configuration, siap pakai langsung.
  - **Production / Docker**: PostgreSQL 16 Alpine (`postgresql://...`) terkelola melalui container `postgres-db`.
- **ORM & Migrations**: Prisma ORM v5 (`prisma/schema.prisma`).
- **Containerization**: Multi-stage Dockerfile & `docker-compose.yml`.

---

## 2. Struktur Database Relasional (11 Model)

Skema database terdefinisi lengkap di [`prisma/schema.prisma`](file:///c:/Antigravity/iaka_hub_360/prisma/schema.prisma):

1. `User` (NPK, Email, Password, Role, Unit, Phone, Avatar)
2. `Proposal` (Kode, Tahun, Judul, Tema, Kategori, Unit Pengusul, Ringkasan, Status Lomba, Status Implementasi, Visibility, ViewCount)
3. `ProposalFile` (Nama, Jenis, Ukuran, Visibility, Versi)
4. `ProposalEvent` (Tanggal, Event, User, Keterangan)
5. `EvaluationScore` (Juri, Kriteria 1-5, Nilai Agregat, Feedback, Status)
6. `ComplianceSimilarity` (Proposal A vs B, Skor %, Kata Kunci Overlap, Status Tindakan, Catatan Reviewer)
7. `ImplementationPlan` (Phase, PIC, Benefit Tahunan Rp, Potensi Replikasi, Catatan)
8. `VirtualFolder` (Nama, Path, Deskripsi)
9. `MasterData` (8 Kelompok: Unit, Tema, Kategori, Periode, Status, Kriteria, Rollout, Approval)
10. `AuditLog` (Actor, Action, Target, Details JSON, IP Address, Timestamp)
11. `SystemSetting` (9 Bagian Konfigurasi Admin)

---

## 3. Menjalankan di Lingkungan Lokal (Development)

```bash
# 1. Install dependensi
npm install

# 2. Sinkronisasi skema database SQLite
npm run prisma:push

# 3. Isi database dengan data realistis PERURI
npm run prisma:seed

# 4. Jalankan Next.js development server
npm run dev
```

Aplikasi dapat diakses di: **`http://localhost:3000`**

Untuk membuka antarmuka visual manajemen database Prisma:
```bash
npm run prisma:studio
```

---

## 4. Menjalankan dengan Docker Compose (Production dengan PostgreSQL)

```bash
# Jalankan container PostgreSQL & Next.js App
docker-compose up -d --build

# Cek log aplikasi
docker-compose logs -f iaka-hub-360
```

Layanan yang aktif:
- **Web App Next.js**: `http://localhost:3000`
- **PostgreSQL Database**: `localhost:5432` (Database: `iaka_hub_360`, User: `iaka_admin`)

---

## 5. Daftar Endpoint Backend API

| Endpoint | Method | Keterangan |
|---|---|---|
| `/api/auth/login` | POST | Autentikasi NPK/Email & Kata Sandi |
| `/api/auth/users` | GET, POST | Mengambil data user & registrasi inovator |
| `/api/proposals` | GET, POST | Pencarian/filter katalog repositori & pengajuan proposal baru |
| `/api/proposals/[id]` | GET, PUT, DELETE | Detail naskah, update metadata & hapus proposal |
| `/api/proposals/[id]/events` | GET, POST | Riwayat timeline event & klarifikasi |
| `/api/evaluations` | GET, POST | Klasemen nilai agregat & input rubric juri |
| `/api/compliance/similarity` | GET, POST | Rekam jejak AI similarity matching & tindakan screening |
| `/api/implementation` | GET, PUT | Pipeline rollout 5 tahap & benefit tahunan |
| `/api/master-data` | GET, POST | Manajemen 8 kelompok data master |
| `/api/settings` | GET, POST | Pengaturan 9 bagian sistem |
| `/api/audit-logs` | GET, POST | Jejak audit aktivitas keamanan sistem |

---

## 6. Panduan Deployment ke Vercel (Next.js Fullstack / Production)

Vercel adalah platform hosting optimal untuk arsitektur Next.js App Router dengan performa global Edge CDN.

### Langkah 1: Push Repository ke GitHub / GitLab
Pastikan seluruh perubahan terkini sudah di-commit dan di-push ke remote repository Git Anda:
```bash
git add .
git commit -m "feat: setup deployment readiness for Vercel & Netlify"
git push origin main
```

### Langkah 2: Import Proyek di Vercel Dashboard
1. Buka [vercel.com](https://vercel.com) dan login dengan akun GitHub Anda.
2. Klik **"Add New..."** > **"Project"**.
3. Pilih repository `iaka-hub-360`.

### Langkah 3: Konfigurasi Build & Environment
- **Framework Preset**: `Next.js` (terdeteksi otomatis).
- **Root Directory**: `./`
- **Build Command**: `prisma generate && next build`
- **Output Directory**: `.next` (default)
- **Environment Variables**:
  - `DATABASE_URL`: Masukkan URL koneksi PostgreSQL production (misalnya dari **Neon.tech**, **Supabase**, atau **Vercel Postgres**):
    ```env
    DATABASE_URL="postgresql://user:password@ep-sample-123.ap-southeast-1.aws.neon.tech/iaka_hub_360?sslmode=require"
    ```
  - `NEXTAUTH_SECRET` / `JWT_SECRET`: *(Opsional / rahasia sesi)*

### Langkah 4: Deploy & Live URL
1. Klik tombol **"Deploy"**.
2. Vercel akan menjalankan build otomatis dan memberikan domain live (contoh: `https://iaka-hub-360.vercel.app`).
3. Setiap ada `git push` ke branch `main`, Vercel akan otomatis melakukan auto-deployment (CI/CD).

---

## 7. Panduan Deployment ke Netlify (Vite SPA / Instant UI/UX Demo)

Netlify sangat ideal untuk deployment cepat versi *client-side SPA* yang super ringan, tanpa latency server, dan sangat cocok untuk demo showcase UI/UX kepada stakeholder & user testing.

### Langkah 1: Hubungkan ke Netlify
1. Buka [app.netlify.com](https://app.netlify.com) dan login.
2. Klik **"Add new site"** > **"Import an existing project"** > **GitHub**.
3. Pilih repository `iaka-hub-360`.

### Langkah 2: Konfigurasi Build Settings (Otomatis via `netlify.toml`)
Netlify akan otomatis membaca file [`netlify.toml`](file:///c:/Antigravity/iaka_hub_360/netlify.toml):
- **Base directory**: (kosongkan / default root)
- **Build command**: `npm run vite:build`
- **Publish directory**: `dist`

### Langkah 3: Deploy & Konfigurasi Custom Domain
1. Klik **"Deploy iaka-hub-360"**.
2. Netlify akan membangun asset `dist/` dalam waktu < 30 detik.
3. Anda akan mendapatkan URL live seperti: `https://iaka-hub-360.netlify.app`.

---

## 8. Checklist Pengujian UI/UX & Kepuasan Pengguna (User Acceptance Testing / UAT)

Untuk memastikan pengalaman pengguna (User Experience) memenuhi standar kepuasan tinggi saat preview di Vercel atau Netlify:

### A. Pengujian Peran & Navigasi (Interactive Role Switcher)
- [ ] Buka aplikasi di live URL.
- [ ] Gunakan fitur **Role Switcher** di navbar kanan atas:
  - **Public Internal (Visitor)**: Pastikan bisa mencari dan memfilter inovasi tanpa login.
  - **Inovator**: Pastikan modul *2. Submit Proposal* dan *2B. Monitoring Status Timeline* tampil jelas dan interaktif.
  - **Reviewer / Compliance**: Pastikan modul *5. Compliance & Similarity* menampilkan perbandingan berdampingan & skor similarity dengan lancar.
  - **Dewan Juri**: Pastikan modul *4. Penilaian* menampilkan rubric penilaian, klasemen Top 10, dan form input skor.
  - **Admin**: Pastikan modul *3. Repository*, *6. Implementation*, *7. Laporan*, *8. Arsip*, *9. Master Data*, dan *10. Pengaturan (9 Bagian)* dapat diakses tanpa hambatan.

### B. Evaluasi Tampilan Responsif (Mobile, Tablet, Desktop)
- [ ] **Desktop (1920x1080 & 1440x900)**: Tata letak kartu, grafik, tabel, dan sidebar proporsional dan elegan.
- [ ] **Tablet (768px - 1024px)**: Menu navigasi adaptif dan tabel tetap terbaca dengan horizontal scroll jika diperlukan.
- [ ] **Mobile (375px - 425px)**: Hamburger menu / header collapsible berfungsi mulus, form input nyaman diisi di smartphone.

### C. Estetika Visual & Branding PERURI
- [ ] Palet warna korporat elegan (Navy `#0A2540`, Deep Blue `#0052CC`, Slate Gray, dan Gold Badge).
- [ ] Tipografi modern dan tajam menggunakan Google Fonts (*Inter* / *Plus Jakarta Sans*).
- [ ] Micro-interactions halus (hover kartu, tombol animasi transisi, feedback badge status).

### D. Pengumpulan Umpan Balik Pengguna (Feedback Loop)
- [ ] Bagikan tautan preview Vercel / Netlify kepada calon pengguna / stakeholder.
- [ ] Gunakan metrik **SUS (System Usability Scale)** atau **CSAT (Customer Satisfaction Score)** untuk menilai kemudahan navigasi, kejelasan informasi repositori, dan kepuasan tampilan.
- [ ] Catat masukan spesifik pada formulir umpan balik untuk iterasi pengembangan berikutnya.
