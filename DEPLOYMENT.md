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
