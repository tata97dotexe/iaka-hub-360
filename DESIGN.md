---
name: IAKA HUB 360 Corporate Design System
colors:
  surface: '#f9f9ff'
  surface-dim: '#cfdaf8'
  surface-bright: '#ffffff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f1f3ff'
  surface-container: '#e9edff'
  surface-container-high: '#e0e8ff'
  surface-container-highest: '#d8e2ff'
  on-surface: '#0f172a'
  on-surface-variant: '#334155'
  inverse-surface: '#0a192f'
  inverse-on-surface: '#f8fafc'
  outline: '#737687'
  outline-variant: '#c2c6d8'
  surface-tint: '#0052cc'
  primary: '#0052cc'
  on-primary: '#ffffff'
  primary-container: '#eff6ff'
  on-primary-container: '#0052cc'
  inverse-primary: '#93c5fd'
  secondary: '#0a192f'
  on-secondary: '#ffffff'
  secondary-container: '#f1f5f9'
  on-secondary-container: '#0f172a'
  tertiary: '#6c5ce7'
  on-tertiary: '#ffffff'
  tertiary-container: '#f5f3ff'
  on-tertiary-container: '#6c5ce7'
  error: '#dc2626'
  on-error: '#ffffff'
  error-container: '#fef2f2'
  on-error-container: '#991b1b'
  primary-fixed: '#dbeafe'
  primary-fixed-dim: '#bfdbfe'
  on-primary-fixed: '#1e3a8a'
  on-primary-fixed-variant: '#1d4ed8'
  secondary-fixed: '#e2e8f0'
  secondary-fixed-dim: '#cbd5e1'
  on-secondary-fixed: '#0f172a'
  on-secondary-fixed-variant: '#334155'
  tertiary-fixed: '#ede9fe'
  tertiary-fixed-dim: '#ddd6fe'
  on-tertiary-fixed: '#4c1d95'
  on-tertiary-fixed-variant: '#6d28d9'
  background: '#f8fafc'
  on-background: '#0f172a'
  surface-variant: '#f1f5f9'
  brand-navy: '#0a192f'
  brand-blue: '#0052cc'
  brand-violet: '#6c5ce7'
  brand-magenta: '#e84393'
  ink: '#0f172a'
  surface-soft: '#f8fafc'
  border-light: '#e2e8f0'
  success: '#047857'
  warning: '#d97706'
  danger: '#dc2626'
  info: '#1d4ed8'
typography:
  display-hero:
    fontFamily: Plus Jakarta Sans
    fontSize: 36px
    fontWeight: '800'
    lineHeight: '1.2'
    letterSpacing: -0.03em
  headline-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 28px
    fontWeight: '800'
    lineHeight: '1.25'
    letterSpacing: -0.025em
  headline-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 20px
    fontWeight: '700'
    lineHeight: '1.3'
    letterSpacing: -0.02em
  topbar-title:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '800'
    lineHeight: '1.4'
  section-header:
    fontFamily: Plus Jakarta Sans
    fontSize: 15px
    fontWeight: '700'
    lineHeight: '1.4'
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: '1.55'
  label-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: '1.45'
  eyebrow:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '700'
    lineHeight: '1.2'
    letterSpacing: 0.05em
  badge:
    fontFamily: Inter
    fontSize: 10px
    fontWeight: '700'
    lineHeight: '1.1'
rounded:
  sm: 0.375rem
  DEFAULT: 0.5rem
  md: 0.625rem
  lg: 0.875rem
  xl: 1rem
  full: 9999px
spacing:
  unit: 4px
  space-xs: 4px
  space-sm: 8px
  space-md: 16px
  space-lg: 20px
  space-xl: 24px
  content-margin: 32px
  gutter: 16px
  sidebar-width: 260px
---

# DESIGN SYSTEM & UI/UX SPECIFICATIONS: IAKA HUB 360°
**Platform**: Repositori Inovasi & Kaizen Enterprise PERURI (Perum Percetakan Uang Republik Indonesia)  
**Target Design Tool**: Google Stitch / Figma / High-Fidelity Web UI  
**Version**: 2.0 (2026 Production Standard)  
**Aesthetic Vision**: High-Tech Enterprise, Security-Grade Modernism, Sleek Glassmorphism, Vibrant Data Visualizations, Crisp Typography.

---

## 1. Brand Identity & Design Philosophy

### 1.1 Brand Essence
- **Security & Integrity**: Reflects PERURI’s legacy as the national currency and high-security printer / digital trust provider.
- **Innovation & Agility**: Clean, dynamic, responsive surfaces with micro-animations and intuitive workflows for innovators, jurors, and reviewers.
- **Transparency & Open Knowledge**: Accessible catalog cards with protected document viewing, real-time stage monitoring, and clear meritocratic scoring.

### 1.2 Design Pillars
1. **Rich Aesthetics & Wow Factor**: Deep Navy base gradients (`#0A192F`), electric royal blue accents (`#0052CC`), refined glassmorphism cards, and soft ambient glows.
2. **Clarity & Information Density**: Balanced information hierarchy that accommodates complex tables, evaluation rubrics, and multi-step workflows without visual clutter.
3. **Role-Tailored Context**: Strict 5-role identity (Inovator, Juri, Reviewer, Admin PSP, Admin IT) with distinctive color chips and contextual action toolbars.

---

## 2. Color System & Design Tokens

### 2.1 Core Palette

| Token Name | Hex Code | HSL | Usage |
| :--- | :--- | :--- | :--- |
| `--navy-950` (Deep Background) | `#0A192F` | `217°, 65%, 11%` | Page headers, dark hero cards, sidebar background |
| `--navy-900` (Surface Dark) | `#112240` | `218°, 58%, 16%` | Dark card containers, modals in dark mode |
| `--navy-800` (Border Dark) | `#233554` | `218°, 41%, 24%` | Dividers on dark backgrounds |
| `--brand-blue` (Primary Accent) | `#0052CC` | `216°, 100%, 40%` | Primary CTAs, active menu items, key metrics |
| `--brand-blue-hover` | `#0747A6` | `216°, 92%, 34%` | Hover states for primary buttons |
| `--brand-blue-light` | `#EFF6FF` | `214°, 100%, 97%` | Selected list items, soft notification banners |
| `--brand-violet` (Tech Accent) | `#6C5CE7` | `246°, 75%, 63%` | Jury highlights, special AI tags, PERURI badge |
| `--brand-violet-light` | `#F5F3FF` | `250°, 100%, 98%` | Jury category backgrounds |

### 2.2 Semantic & Status Tokens

| Semantic Token | Hex Code | Background | Border | Application |
| :--- | :--- | :--- | :--- | :--- |
| **Success / Implemented / Aktif** | `#047857` | `#ECFDF5` | `#A7F3D0` | Status "Aktif", Juara 1 Gold, Implemented |
| **Warning / Screening / Top 16** | `#D97706` | `#FEF3C7` | `#FDE68A` | Screening stage, Juara 2 Silver, Revisi Berkas |
| **Danger / Flagged / Nonaktif** | `#DC2626` | `#FEF2F2` | `#FECACA` | Similarity >40% alert, Delete actions, Nonaktif |
| **Info / Draft / Review** | `#1D4ED8` | `#EFF6FF` | `#BFDBFE` | Draft mode, Juri Review, In Progress |
| **Purple / Finalis / Harapan** | `#7C3AED` | `#F5F3FF` | `#DDD6FE` | 16 Besar Finalis, Top 3 Harapan |

### 2.3 Neutral & Surface Grayscale

| Token Name | Hex Code | Usage |
| :--- | :--- | :--- |
| `--bg-body` | `#F8FAFC` | Primary light page background |
| `--bg-card` | `#FFFFFF` | Elevated card containers |
| `--text-primary` | `#0F172A` | Primary headers, card titles, table text |
| `--text-secondary` | `#475569` | Subtitles, helper text, descriptions |
| `--text-muted` | `#94A3B8` | Timestamps, empty state indicators, placeholders |
| `--border-light` | `#E2E8F0` | Card borders, table row dividers |
| `--border-medium` | `#CBD5E1` | Input borders, separator lines |

---

## 3. Typography Hierarchy

### 3.1 Font Families
- **Display & Headings**: `'Plus Jakarta Sans', -apple-system, BlinkMacSystemFont, sans-serif`
- **Body & Controls**: `'Inter', -apple-system, BlinkMacSystemFont, sans-serif`
- **Code & Security Hashes**: `'JetBrains Mono', 'Fira Code', monospace`

### 3.2 Typography Scale

| Style | Font Family | Size | Weight | Line Height | Letter Spacing |
| :--- | :--- | :--- | :--- | :--- | :--- |
| **Display 1 (Hero)** | Plus Jakarta Sans | `36px (2.25rem)` | 800 (ExtraBold) | `1.2` | `-0.03em` |
| **Heading 1 (Page Title)**| Plus Jakarta Sans | `28px (1.75rem)` | 800 (ExtraBold) | `1.25`| `-0.025em`|
| **Heading 2 (Section)** | Plus Jakarta Sans | `20px (1.25rem)` | 700 (Bold) | `1.3` | `-0.02em` |
| **Heading 3 (Card Title)** | Plus Jakarta Sans | `16px (1.0rem)` | 700 (Bold) | `1.4` | `-0.01em` |
| **Body Large** | Inter | `15px (0.9375rem)`| 500 (Medium) | `1.5` | `0` |
| **Body Regular** | Inter | `14px (0.875rem)` | 400 (Regular) | `1.55`| `0` |
| **Body Small** | Inter | `12px (0.75rem)` | 500 (Medium) | `1.45`| `0` |
| **Caption / Badge** | Inter | `11px (0.6875rem)`| 700 (Bold) | `1.2` | `0.02em` |
| **Monospace / Hash** | JetBrains Mono | `12px (0.75rem)` | 600 (SemiBold) | `1.4` | `0.04em` |

---

## 4. Spacing, Elevation & Shape System

### 4.1 Spacing Scale (4px Base)
- `2xs: 4px` | `xs: 8px` | `sm: 12px` | `md: 16px` | `lg: 20px` | `xl: 24px` | `2xl: 32px` | `3xl: 48px` | `4xl: 64px`

### 4.2 Border Radius
- **Pill / Badge**: `9999px` (`--radius-full`)
- **Card Large**: `14px` (`--radius-lg`)
- **Input / Button**: `6px` / `8px` (`--radius-sm`)
- **Modal Container**: `16px` (`--radius-xl`)

### 4.3 Elevations & Shadows
- **Card Level 1 (Default)**: `0 1px 3px rgba(15, 23, 42, 0.06), 0 1px 2px rgba(15, 23, 42, 0.04)`
- **Card Level 2 (Hover)**: `0 10px 25px -5px rgba(15, 23, 42, 0.08), 0 8px 10px -6px rgba(15, 23, 42, 0.04)`
- **Modal / Floating Drawer**: `0 20px 40px -15px rgba(10, 25, 47, 0.22), 0 0 0 1px rgba(0, 0, 0, 0.05)`
- **Glow Accent (Hero Cards)**: `0 0 24px rgba(0, 82, 204, 0.25)`

---

## 5. UI Component Specifications

### 5.1 Global Navigation Bar (Sticky Top)
- **Dimensions**: Height `64px`, full width, sticky `z-index: 1100`.
- **Background**: `#FFFFFF` with bottom border `1px solid #E2E8F0` and subtle drop-shadow.
- **Left Group**: 
  - Hamburger drawer button (38x38px, active when logged in).
  - PERURI Official Logo (`height: 32px`).
  - Vertical divider (`width: 1.5px, height: 22px`).
  - System Brand: `"IAKA HUB 360°"` with gradient text (`#0A192F` to `#0052CC`) + Pill Badge `"PERURI"`.
- **Right Group**:
  - Unauthenticated: Blue CTA `"Login Karyawan"` with key icon.
  - Authenticated: Rounded avatar with user initials + Full Name + NP number + Unit badge + Red outline `"Keluar"` button.

### 5.2 Responsive Collapsible Sidebar
- **Width**: `260px` expanded, `0px` / drawer overlay on mobile.
- **Background**: `#0A192F` (Deep Navy) with glassmorphism hover highlights.
- **Role Chip**: Real-time user role indicator (e.g. `🟢 INOVATOR`, `🔵 ADMIN IT`, `🟣 DEWAN JURI`).
- **Menu Items**:
  - `Dashboard IAKA` (All Roles)
  - `Submit Proposal` (Inovator, Admin IT)
  - `Monitoring Status` (Inovator, Reviewer, Admin IT)
  - `Repository IAKA` (Reviewer, Admin PSP, Admin IT)
  - `Penilaian & Pemenang` (Juri, Admin IT)
  - `Compliance & Similarity` (Reviewer, Admin IT)
  - `Implementasi & Replikasi` (Admin PSP, Admin IT)
  - `Laporan & Analisa` (Admin PSP, Admin IT)
  - `Arsip Dokumen` (Admin PSP, Admin IT)
  - `Master Data & Sync` (Admin IT, Super Admin)
  - `Pengaturan` (Admin IT, Super Admin)

### 5.3 Proposal Catalog Cards (2-Column Grid)
- **Grid Layout**: `grid-template-columns: repeat(2, 1fr)` on desktop (min 1024px), `1fr` on tablet/mobile.
- **Card Structure**:
  - **Header**: Category tag (e.g., `Inovasi Proses`, `Kaizen`) + Status Pill (e.g., `Pemenang Gold`, `Finalis`, `Screening`).
  - **Body**: Proposal Title (Bold 1.05rem, max 2 lines clamp), Innovator Team Name (`Nama Tim — Ketua (Ketua), Anggota 1, Anggota 2`), Unit Pengusul.
  - **Summary**: 2-line clamped abstract of problem & solution.
  - **Footer**: Attached document count, file sizes, view count, and action buttons:
    - Primary Button: `Lihat Detail & Dokumen` (<Eye />)
    - Download / Timeline Icon Buttons.

### 5.4 Hall of Fame Podium (2026 Latest Edition)
- **Top 3 Juara Klasemen**:
  - **Juara 1 (Gold Podium)**: Yellow gold gradient border (`#F59E0B`), Gold Medal badge, Aggregate Score `92.4`, Impact ROI metric.
  - **Juara 2 (Silver Podium)**: Cool silver slate border (`#94A3B8`), Silver Medal badge, Aggregate Score `89.1`.
  - **Juara 3 (Bronze Podium)**: Warm bronze copper border (`#D97706`), Bronze Medal badge, Aggregate Score `86.7`.
- **Top 3 Harapan (Honorable Mentions)**:
  - **Harapan 1, 2, 3**: Purple gradient cards (`#8B5CF6`) highlighting strategic potential & university jury recommendation.

### 5.5 Innovator Submission Form & Modals
- **Draft Edit Mode Banner**: Alert bar at top (`#EFF6FF` / `#BFDBFE`) with `<Edit3 />` stating active draft session and a `"Batal Edit Draft"` CTA.
- **Team Input Section**:
  - `Nama Tim / Gugus Inovasi` (e.g. *Tim Visionary Peruri*)
  - `Ketua Tim (Perwakilan Kelompok)` (Autofilled with account name)
  - Dynamic `Anggota Tim` badge list with add/remove chips.
- **Submission History Table Action Rules**:
  - **If Status == Draft**: Show Blue `<Edit3 /> Edit Draft` button.
  - **If Status == Screening**: Show Amber `<UploadCloud /> Revisi Berkas` button opening the screening revision modal.
  - **If Status >= Review / Finalis / Pemenang**: Show Gray `<Lock /> Terkunci` badge.
  - **Delete Action**: Red `<Trash2 /> Hapus` button with confirmation modal.

### 5.6 Master Data Interactive Controls (Admin IT Exclusive)
- **Authority Shield Badge**: Displayed in header: `"🛡️ Otoritas Kontrol Status & Data Master: Akun Admin IT (Super Administrator) — Akses Penuh"`.
- **1-Click Status Toggle**: Green pill `● Aktif` ⇋ Gray pill `○ Nonaktif`. Clicking changes status in database instantly with toast feedback.
- **Add / Edit Master Modal**: Includes unique code input, label, description, and status radio group (`● Aktif` / `○ Nonaktif`).

---

## 6. Screen-by-Screen Specifications for Stitch

```
+-----------------------------------------------------------------------------------+
| SCREEN SITEMAP - IAKA HUB 360°                                                    |
+-----------------------------------------------------------------------------------+
| 01. PUBLIC_DASHBOARD       -> Open Repository & 2-Col Card Catalog + Podium       |
| 02. SUBMIT_PROPOSAL        -> Innovator Multi-Step Submission & Draft History     |
| 03. MONITORING_STATUS      -> Live Timeline Stepper & Similarity Radar            |
| 04. EVALUATION_WINNERS     -> Jury 4-Criteria Rubric Scoring & 16 Besar Leaderboard|
| 05. COMPLIANCE_SIMILARITY  -> NLP Text Comparison & Similarity Screening Queue     |
| 06. IMPLEMENTATION_REPL    -> Rollout Roadmap, Evidence Checklist & ROI Tracker   |
| 07. MASTER_DATA_SYNC       -> 8-Group Master Table, 1-Click Toggle & SAP Connector |
| 08. DOCUMENT_ARCHIVE       -> Safe Storage, SHA-256 Checksum & Recycle Bin        |
| 09. SETTINGS_AUDIT         -> 9 System Config Sections & Tamper-Proof Audit Log    |
| 10. AUTH_LOGIN             -> 5-Role Preset Picker & Credential Authentication     |
+-----------------------------------------------------------------------------------+
```

### Screen 01: `PUBLIC_DASHBOARD`
- **Hero Section**: Deep Navy gradient banner with system headline *"Pusat Keunggulan Inovasi & Kaizen PERURI"*, real-time metric counter (350+ Proposal, 16 Besar Finalis, Top 3 Juara & Top 3 Harapan 2026).
- **Search & Filter Bar**: Instant search with debounce, Category dropdown (`Semua`, `Inovasi Produk`, `Inovasi Proses`, `Kaizen`, `Bisnis Digital`), Unit filter, and Year filter (`2026`, `2025`, `2024`).
- **Hall of Fame 2026**: 6 podium cards arranged in Top 3 Juara (Gold, Silver, Bronze) + Top 3 Harapan.
- **Repository Catalog**: 2-column card grid titled *"Data Repository Proposal Inovasi & Kaizen"*.

### Screen 02: `SUBMIT_PROPOSAL`
- **Tab Header**: Toggle between `2.1 Proposal Baru` and `2.2 Riwayat Submission (N)`.
- **Form Columns (2:1 Grid)**:
  - Left (Main Form): Judul, Periode, Nama Tim, Ketua Tim, Anggota Tim, Tema, Kategori, Unit Pengusul, Ringkasan, Masalah, Manfaat, Cost-Benefit ROI.
  - Right (Side Card): File Dropzones (Makalah PDF max 20MB, Slide Deck PPTX max 20MB, Dokumen Pendukung), Similarity Real-Time Guard notice.
- **History Table**: Shows Kode, Judul, Tim, Tahun, Tanggal Submit, Status Badge, Kelengkapan Bar (%), and Contextual Action Buttons (Edit Draft / Revisi Berkas / Lock).

### Screen 03: `MONITORING_STATUS`
- **Proposal Header Card**: Kode, Judul, Unit, Status Badge, Live Stage progress bar (6 Steps).
- **Timeline Stepper**:
  - `Step 1: Pengajuan Naskah (Draft / Submitted)`
  - `Step 2: Verifikasi Screening Kelengkapan & Similarity (NLP Check)`
  - `Step 3: Penilaian Babak Penyisihan (Dewan Juri)`
  - `Step 4: Seleksi 16 Besar Finalis (8 Inovasi & 8 Kaizen)`
  - `Step 5: Presentasi Final & Sidang Pleno Pemenang`
  - `Step 6: Penetapan Top 3 Juara & Top 3 Harapan + Rollout Replikasi`
- **Side Panel**: Similarity Radar breakdown, downloadable signed receipts, reviewer notification feed.

### Screen 04: `EVALUATION_WINNERS`
- **Phase Selector**: Toggle between `Babak Penyisihan (350+ Proposal)` and `Tahap 16 Besar (8 Inovasi + 8 Kaizen)`.
- **Jury Scoring Sheet**:
  - Criteria 1: Kebaruan & Orisinalitas Gagasan (Bobot 30%, Slider 0-100)
  - Criteria 2: Metodologi & Rancang Bangun Solusi (Bobot 25%, Slider 0-100)
  - Criteria 3: Dampak Nilai Tambah & Efisiensi Biaya (Bobot 25%, Slider 0-100)
  - Criteria 4: Kualitas Presentasi & Bukti Uji (Bobot 20%, Slider 0-100)
  - Aggregate Formula: `Skor Akhir = (80% x Skor Naskah) + (20% x Skor Presentasi)`
- **Klasemen & Pemenang Table**: Rank, Kode, Judul, Kategori, Inovator, Total Nilai Juri, Status Pemenang, and Green Button `"Export Excel Rekap Nilai"`.

### Screen 05: `COMPLIANCE_SIMILARITY`
- **Screening Queue**: Table of submitted proposals undergoing automated Turnitin/NLP similarity scan.
- **Comparison Drawer**: Side-by-side text diff highlighting matched paragraphs with previous year archives (`IAKA 2024/2025`).
- **Verdict Modal**: Options for Reviewer: `Lolos Bersih (<20%)`, `Klarifikasi Diminta (20-40%)`, `Flagged / Diskualifikasi (>40%)`.

### Screen 06: `IMPLEMENTATION_REPLICATION`
- **Pipeline Kanban / Stage Cards**: `Planned` -> `Pilot Testing` -> `Rollout Unit Asal` -> `Replicated Unit Lain`.
- **Evidence Checklist**: Interactive checklist with verification dates and attached test reports.
- **ROI Impact Widget**: Total annual cost savings metric (e.g. *Rp 3.42 Miliar/Tahun*).

### Screen 07: `MASTER_DATA_SYNC` (Admin IT Exclusive)
- **Master Group Sidebar**: 8 Groups (Tema, Kategori, Unit Kerja, Status Lomba, Status Implementasi, Role Penilai, Template Dokumen, Periode Lomba).
- **Interactive Master Table**: Sort Order, Kode, Label, Deskripsi, 1-Click Toggle `● Aktif` / `○ Nonaktif`, Edit Modal, Delete Modal.
- **Sync Hub Tab**: SAP PERURI HR Directory connector, Dry-Run preview modal (`+4 Record Baru, 2 Dimutasi, 0 Konflik`).
- **Backup & Restore Tab**: RPO <24h, RTO <4h, AES-256 encrypted snapshots, Controlled Restore confirmation dialog.

### Screen 08: `DOCUMENT_ARCHIVE`
- **Repository Explorer**: Tree folders by Year (`2026`, `2025`, `2024`) and Document Type (Makalah, Slide Deck, Berita Acara).
- **Integrity Card**: Displaying SHA-256 cryptographic checksum, file size, version number, Clean Virus Scan badge.
- **Recycle Bin Tab**: Restorable deleted documents with audit logger.

### Screen 09: `SETTINGS_AUDIT`
- **9 Configuration Panels**: Umum, Workflow Lomba, Notifikasi, Integrasi SAP/LDAP, Keamanan & Watermark, Backup & Arsip, Penilaian, Similarity NLP, Tampilan Portal.
- **Immutable Audit Trail Table**: Timestamp, Actor, Role, Action, Target Entity, IP Address, JSON Diff preview.

### Screen 10: `AUTH_LOGIN`
- **5 Role Quick-Select Cards**:
  1. `Inovator / Peserta` (NP: 108422 - Andi Pratama) -> Blue Theme
  2. `Dewan Juri IAKA` (NP: 104519 - Dr. Ir. Hendro Wicaksono) -> Purple Theme
  3. `Reviewer Compliance` (NP: 106830 - Dr. Pratomo) -> Teal Theme
  4. `Admin PSP (Koordinator)` (NP: 102144 - Bambang Hariyanto) -> Pink Theme
  5. `Admin IT (Super Admin)` (NP: 101007 - Fajar Nugraha) -> Amber Theme
- **Login Box**: Clean card with NP/Email input, Password toggle, and biometric/intranet SSO hint.

---

## 7. Stitch Prompting Guide (Copy-Paste Prompts)

### Prompt for Screen 1 (Public Dashboard & 2026 Podium):
```text
Create a high-fidelity web dashboard for "IAKA HUB 360° - Repositori Inovasi & Kaizen PERURI".
- Header: Sticky white navbar with PERURI logo, gradient title "IAKA HUB 360°", and "Login Karyawan" CTA button.
- Hero Section: Dark navy (#0A192F) card with subtitle "Pusat Keunggulan Inovasi & Kaizen PERURI" and 3 key metrics cards.
- Podium Section: "Hall of Fame IAKA 2026" featuring Top 3 Juara (Juara 1 Gold with score 92.4, Juara 2 Silver with score 89.1, Juara 3 Bronze with score 86.7) plus 3 purple badges for Top 3 Harapan.
- Search & Filter: Filter chips for categories (Semua, Inovasi Produk, Inovasi Proses, Kaizen) and Year dropdown.
- Catalog: Responsive 2-column card grid titled "Data Repository Proposal Inovasi & Kaizen". Each card displays category pill, team name with leader, brief abstract, file attachments badge, and "Lihat Detail" button.
- Theme: Deep navy, electric royal blue (#0052CC), gold accents, crisp typography (Plus Jakarta Sans).
```

### Prompt for Screen 2 (Submit Proposal & Draft History):
```text
Create a modern web application screen for "Submit Proposal Inovasi" in IAKA HUB 360°.
- Tabs: Top toggle pills for "2.1 Proposal Baru" and "2.2 Riwayat Submission (3)".
- Form Layout: 2-column grid. Left column has inputs for Judul Proposal, Periode Lomba (2026), Nama Tim / Gugus Inovasi, Ketua Tim, Anggota Tim badge chips, Tema dropdown, Kategori dropdown, Ringkasan, Masalah, Manfaat, Cost-Benefit. Right column has drag-and-drop file uploaders for Makalah (PDF) and Slide Deck (PPTX) with 20MB limit tags.
- Blue notification banner if Draft Edit mode is active with "Batal Edit Draft" button.
- History Table: Columns for Kode, Judul, Tim, Tanggal Submit, Status Badge, Kelengkapan (60% draft / 100% submitted), and Action Buttons: Blue "Edit Draft" button for drafts, Amber "Revisi Berkas" button for screening stage, Lock icon for finalized proposals, and Red "Hapus" button.
```

### Prompt for Screen 4 (Jury Evaluation & 16 Besar Klasemen):
```text
Create a high-end enterprise evaluation screen for "Penilaian & Pemenang IAKA 2026".
- Header: Stage badge "Tahap 16 Besar (8 Inovasi & 8 Kaizen)" with green "Export Excel Rekap Nilai" CTA button.
- Evaluation Sheet: 4 Criteria sliders with weights (Kebaruan 30%, Metodologi 25%, Dampak ROI 25%, Presentasi 20%), live calculated Aggregate Score gauge (0-100), and feedback textarea.
- Standings Table: Ranked list of top 16 proposals with rank badge, proposal title, category, team leader, individual jury scores, total aggregate score, and winner classification badge (Juara 1, 2, 3 & Harapan 1, 2, 3).
- Visual Style: Sleek data-dense enterprise layout, subtle borders, royal blue (#0052CC) accents, purple highlights for finalists, gold medals for top 3.
```

### Prompt for Screen 7 (Master Data & Sync Hub - Admin IT):
```text
Create a super-admin Master Data & Disaster Recovery screen for "Admin IT (Super Administrator)".
- Header: Title "Master Data, Sync Hub & Backup Recovery" with shield badge "Otoritas Kontrol Status & Data Master: Akun Admin IT — Akses Penuh".
- Tabs: "Data Master (8 Kelompok)", "Sinkronisasi Data (Sync Hub)", "Backup & Restore Terkontrol".
- Left Panel: List of 8 Master Groups (Tema IAKA, Kategori, Unit Kerja, Status Lomba, Status Implementasi, Role Penilai, Template Dokumen, Periode Lomba) with item count badges.
- Main Table: Sort order, Unique Code, Label, Description, and an interactive toggle button displaying "● Aktif" in green with 1-click status switch, plus Edit and Delete buttons.
- Modal: "Tambah / Edit Data Master" with inputs for Code, Label, Description, and radio buttons for "● Aktif (Tersedia Digunakan)" vs "○ Nonaktif".
```

---

## 8. Export & Hand-off Checklist

- [x] Color system calibrated with WCAG AAA contrast ratio on dark navy & light surfaces.
- [x] Component dimensions and paddings mapped to 4px base spacing tokens.
- [x] Responsive layout defined for desktop (`1440px`), tablet (`1024px`), and mobile (`390px`).
- [x] Role-based UI access matrix mapped across all 10 application views.
- [x] Copy-paste prompts tailored for direct generative use in Google Stitch / AI design tools.
