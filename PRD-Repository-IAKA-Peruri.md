# PRD — Repository IAKA PERURI

**Nama kerja yang direkomendasikan:** IAKA HUB 360°  
**Subjudul:** Repositori Inovasi & Kaizen PERURI  
**Dokumen:** Product Requirements Document (PRD) siap-tempel ke ngodingpakeai.com  
**Bahasa:** Bahasa Indonesia  
**Zona waktu:** Asia/Jakarta (UTC+07:00)  
**Status:** Rancangan awal untuk pembuatan prototype dan pengembangan MVP

---

## 0. Instruksi untuk AI coding

Anda adalah **Senior Product Engineer, UI/UX Designer, dan Solution Architect**. Bangun website internal PERURI bernama **IAKA HUB 360° — Repositori Inovasi & Kaizen PERURI** berdasarkan PRD ini.

Gunakan PRD ini sebagai sumber kebenaran utama. Buat aplikasi yang rapi, responsif, dapat digunakan, dan memiliki alur kerja yang jelas. Jangan hanya membuat gambar statis; setiap tabel, filter, form, tab, tombol, modal, status, upload, notifikasi, dan perubahan halaman harus memiliki perilaku yang dapat diuji.

Gunakan data demo realistis berbahasa Indonesia untuk prototype, tetapi tandai data tersebut sebagai data contoh. Jangan menghardcode angka statistik seolah-olah merupakan data produksi. Siapkan struktur database/API agar data demo dapat diganti dengan data PERURI.

Jangan menambahkan fitur di luar ruang lingkup utama tanpa menandainya sebagai **opsional**. Fitur implementasi/evidence pada sisi user/inovator **ditunda dan tidak boleh dibuat pada MVP**. Modul Implementation/Replication tetap dibuat untuk admin sesuai halaman 6.

---

## 1. Ringkasan produk

IAKA adalah platform terpusat untuk mengelola siklus hidup program **Innovation Award & Kaizen Award** di PERURI, mulai dari pengajuan proposal, pemeriksaan kelengkapan dan kemiripan, penilaian, penetapan pemenang, pemantauan implementasi/replikasi, pelaporan, pengarsipan, sampai pengelolaan master data dan konfigurasi sistem.

Platform memiliki dua pengalaman utama:

1. **Akses publik internal tanpa login** untuk seluruh karyawan PERURI yang ingin mencari, membaca metadata, mempelajari, dan mengunduh proposal yang telah dinyatakan boleh dipublikasikan.
2. **Akses terautentikasi** untuk karyawan/inovator peserta serta admin/koordinator IAKA.

Kata “publik” pada PRD ini berarti **public internal PERURI**. Akses tanpa login tidak otomatis berarti aplikasi terbuka ke internet. Akses jaringan dapat dibatasi pada intranet PERURI, VPN, atau domain resmi yang ditentukan oleh tim keamanan.

### Rekomendasi nama dan identitas logo

Nama yang paling direkomendasikan adalah **IAKA HUB 360°** karena mudah dipahami, sudah sesuai dengan referensi UI, dan menggambarkan satu pusat pengelolaan inovasi dari pengajuan sampai implementasi dan replikasi.

Alternatif nama:

| Nama | Kesan | Catatan |
|---|---|---|
| **IAKA HUB 360°** | Terpadu dan modern | Rekomendasi utama; cocok untuk repository sekaligus monitoring end-to-end |
| IAKA Nexus | Digital dan strategis | Cocok jika ingin nama lebih singkat dan tech-oriented |
| IAKA Connect | Kolaboratif | Menekankan knowledge sharing dan replikasi antarunit |
| IAKA Insight | Analitis | Cocok jika fokus utama platform adalah data, evaluasi, dan insight |
| IAKA One | Sederhana dan korporat | Menekankan satu platform untuk seluruh proses IAKA |

### Arahan logo

- Gunakan **logo resmi PERURI terbaru** sebagai aset brand resmi. Jangan menggambar ulang, mengubah proporsi, atau mengubah warna logo PERURI.
- Di sebelah logo PERURI, tampilkan identitas produk: **IAKA HUB 360°** dan subjudul **Inovasi & Kaizen PERURI**.
- Logo IAKA dapat menggunakan simbol **bohlam/ide di dalam lingkaran 360°** atau kombinasi bohlam dengan panah siklus implementasi.
- Gunakan gaya visual yang bersih, profesional, dan konsisten dengan identitas PERURI: dasar navy/blue, aksen violet-magenta seperlunya, permukaan putih, border tipis, dan radius kartu moderat.
- Siapkan versi horizontal untuk header, versi ikon untuk favicon, dan versi satu warna untuk kebutuhan cetak.
- Terapkan asset logo PERURI dari brand guideline resmi melalui konfigurasi `/branding`; jangan membuat logo palsu di dalam kode.

---

## 2. Latar belakang dan masalah

Data inovasi dan kaizen berpotensi tersebar pada spreadsheet, folder, email, dan dokumen terpisah. Kondisi ini menyulitkan:

- pencarian proposal lama;
- pendeteksian judul atau substansi yang berulang;
- monitoring tahapan penilaian dan status proposal;
- pemantauan implementasi dan replikasi;
- pembuatan laporan historis dan analisis manfaat;
- pengelolaan versi serta arsip dokumen;
- pengendalian akses dan jejak audit.

IAKA HUB 360° menjadi sumber data terpusat dengan hak akses berbasis peran.

---

## 3. Tujuan dan indikator keberhasilan

### Tujuan produk

1. Menyediakan repository inovasi dan kaizen yang mudah dicari oleh seluruh karyawan PERURI.
2. Memudahkan karyawan/inovator mengajukan proposal dan memantau statusnya.
3. Membantu admin mengendalikan proses screening, similarity check, penilaian, dan penetapan pemenang.
4. Menyediakan monitoring implementasi, replikasi, evidence, manfaat, dan biaya.
5. Menyediakan laporan serta analisis yang konsisten dan dapat diekspor.
6. Menjamin dokumen memiliki metadata, versi, status, audit trail, backup, dan mekanisme pemulihan.

### Indikator keberhasilan MVP

- Karyawan PERURI dapat membuka dashboard dan mencari proposal tanpa login.
- Proposal yang belum disetujui untuk publik tidak muncul di akses publik.
- Inovator dapat membuat draft, mengunggah dokumen, submit, dan melihat riwayat submission.
- Status submission berada pada halaman monitoring terpisah, bukan memenuhi halaman form submit.
- Admin dapat memonitor seluruh proposal melalui filter dan tabel.
- Admin dapat melakukan similarity check berbasis file dan menindaklanjuti hasilnya.
- Hasil tindakan compliance dapat dikirim kepada inovator terkait.
- Admin dapat melakukan sinkronisasi, backup, dan restore melalui kontrol yang memiliki audit trail.
- Pengaturan admin memiliki tepat **9 bagian dalam satu halaman vertikal**.

---

## 4. Batasan ruang lingkup

### Termasuk dalam MVP

- Dashboard dan repository public internal tanpa login.
- Form submit proposal untuk karyawan/inovator.
- Riwayat submission.
- Halaman monitoring status submission terpisah.
- Repository proposal untuk admin.
- Penilaian dan pemenang untuk admin.
- Compliance dan similarity check untuk admin.
- Pelaporan hasil compliance kepada inovator.
- Implementation/Replication untuk admin.
- Laporan dan analisa untuk admin.
- Arsip dokumen untuk admin.
- Master data untuk admin.
- Sinkronisasi data, backup, dan restore terkontrol untuk admin.
- Pengaturan admin dalam satu halaman vertikal berisi 9 bagian.
- RBAC, audit trail, notifikasi, pencarian, filter, pagination, upload, export, dan validasi file.

### Ditunda / tidak dibuat pada MVP

- Form **Implementation / Replication & Evidence** pada halaman user/inovator.
- Upload evidence implementasi langsung oleh user/inovator.
- Fitur yang mencoba memblokir screenshot perangkat atau browser.
- Keputusan otomatis AI yang langsung menetapkan proposal sebagai plagiat, tidak lolos, atau pemenang tanpa review manusia.
- Integrasi produksi yang belum memiliki endpoint atau spesifikasi resmi.

### Catatan penting tentang screenshot dan preview dokumen

Hapus tombol **Preview Konten Proposal**, embedded document viewer, dan fitur screenshot di dalam browser pada akses public. Akses public cukup menampilkan metadata, ringkasan, status publikasi, dan tombol download untuk file yang telah disetujui.

Jangan membuat klaim bahwa screenshot dapat dicegah secara teknis. Browser dan sistem operasi tidak dapat menjamin pemblokiran screenshot. Jika dokumen perlu dilindungi, gunakan klasifikasi dokumen, pembatasan hak akses, watermark pada file, dan persetujuan publikasi.

---

## 5. Peran pengguna dan hak akses

| Peran | Login | Akses utama | Batasan |
|---|---:|---|---|
| Karyawan PERURI / public internal | Tidak | Dashboard, pencarian repository, kategori, tahun, detail metadata, download file public | Tidak dapat submit, mengubah data, melihat nilai juri, komentar internal, similarity detail, atau dokumen nonpublik |
| Karyawan peserta / inovator | Ya | Proposal Baru, Riwayat Submission, Monitoring Status Submission milik sendiri | Tidak dapat membuka modul admin atau melihat proposal peserta lain yang bersifat internal |
| Admin/Koordinator IAKA | Ya | Seluruh modul admin 3–10, pengaturan, master data, approval, laporan, archive | Aksi sensitif tetap dicatat dan dapat memerlukan konfirmasi |
| Reviewer/Tim Compliance | Ya | Queue compliance, similarity, kelengkapan, komentar, rekomendasi tindakan | Tidak dapat mengubah master data atau menetapkan pemenang kecuali diberi izin |
| Juri/Penilai | Ya | Proposal yang ditugaskan, rubric penilaian, jadwal, input nilai | Tidak dapat melihat proposal di luar penugasan dan tidak dapat mengubah nilai yang sudah dikunci |
| Super Admin Sistem | Ya | Semua akses teknis, role, backup/restore, konfigurasi sistem | Digunakan terbatas untuk administrator yang ditunjuk |

### Prinsip akses

- Terapkan **least privilege**.
- Gunakan RBAC dengan izin granular: `view`, `create`, `edit`, `submit`, `review`, `score`, `finalize`, `download`, `archive`, `restore`, `manage-master-data`, `manage-settings`.
- Admin dapat mengatur status visibilitas setiap file: `Public Approved`, `Internal Only`, `Restricted`, atau `Archived`.
- Data public tidak boleh menampilkan email pribadi, nomor identitas, komentar reviewer, nilai mentah juri, hasil similarity internal, atau audit log.
- Semua perubahan status, dokumen, nilai, hak akses, master data, backup, restore, dan pengaturan dicatat dalam audit trail.

---

## 6. Arsitektur informasi dan urutan halaman

### Top-level menu 1–10

1. Dashboard IAKA — public internal tanpa login.
2. Submit Proposal — user/inovator; terdiri dari Proposal Baru dan Riwayat Submission. Monitoring status adalah halaman terpisah di area user.
3. Repository Innovation / Kaizen — admin.
4. Penilaian & Pemenang — admin.
5. Compliance & Similarity Check — admin.
6. Implementation / Replication — admin.
7. Laporan & Analisa — admin.
8. Arsip Dokumen — admin.
9. Master Data — admin, termasuk Sync dan Backup/Restore.
10. Pengaturan — admin, satu halaman vertikal dengan 9 bagian.

Secara teknis akan ada route tambahan untuk **Monitoring Status Submission**, tetapi route tersebut merupakan submodul user dari nomor 2 agar struktur top-level tetap 10 modul.

### Navigasi public internal

- Beranda
- Repositori IAKA
- Kategori
- Tahun
- Proposal Populer / Terpopuler
- FAQ
- Tombol masuk ke area Submit Proposal untuk karyawan peserta

### Navigasi admin

- Dashboard
- Repository Innovation / Kaizen
- Penilaian & Pemenang
- Compliance & Similarity Check
- Implementation / Replication
- Laporan & Analisa
- Arsip Dokumen
- Master Data
- Pengaturan

### Navigasi user/inovator

- Dashboard ringkas user
- Submit Proposal
- Riwayat Submission
- Monitoring Status Submission
- Profil dan logout

---

## 7. Spesifikasi halaman 1 — Dashboard IAKA public internal

### Tujuan

Memberikan pintu masuk tanpa login bagi seluruh karyawan PERURI untuk menemukan pengetahuan, proposal inovasi, kaizen, pemenang, dan inovasi yang telah diimplementasikan.

### Komponen UI

- Header dengan logo resmi PERURI, logo/wordmark IAKA HUB 360°, search global, dan label “Public Internal Access — Tanpa Login”.
- Hero/title: `IAKA HUB 360° — Repositori Inovasi & Kaizen PERURI`.
- Kartu statistik: total proposal public, total tahun, total kategori/tema, total pemenang, total implemented, dan total file yang dapat diunduh.
- Search: judul proposal, peserta/tim, unit kerja, tema, kategori, dan kata kunci.
- Filter: tahun, tema/kategori, unit kerja, status public, jenis file, dan urutan.
- Section `Unduh & Replikasi Inovasi` untuk proposal pemenang/implemented yang telah diizinkan dipelajari dan diunduh.
- Daftar proposal dalam mode tabel dan kartu responsif.
- FAQ dan penjelasan bahwa repository digunakan untuk knowledge sharing serta replikasi inovasi.

### Perilaku public

- Tidak meminta login untuk membuka dashboard, mencari, memfilter, membaca ringkasan, atau membuka detail metadata.
- Daftar proposal bersifat **read-only**.
- Tombol aksi hanya `Lihat Detail Metadata` dan `Download File Public`.
- Hapus tombol `Preview`, `Preview Konten Proposal`, screenshot viewer, dan embedded document viewer dari halaman public.
- File hanya dapat diunduh jika status file `Public Approved` dan proposal telah melewati aturan publikasi.
- Admin dapat menyembunyikan file tertentu meskipun proposalnya public.
- Tidak menampilkan draft, proposal yang ditolak, proposal dengan status restricted, komentar internal, nilai juri, similarity score internal, atau data personal sensitif.
- Catat event download secara aman tanpa menampilkan data pelacak kepada user.

### Detail metadata public

- Judul proposal.
- Tahun.
- Tema/kategori.
- Unit pengusul.
- Nama tim atau nama inovator sesuai aturan publikasi.
- Ringkasan inovasi.
- Masalah dan manfaat tingkat tinggi.
- Status public: Pemenang, Implemented, Replicated, atau status lain yang disetujui.
- Daftar file yang boleh diunduh.
- Tag kata kunci.

### Acceptance criteria

- Dashboard dapat dibuka tanpa login dari jaringan yang diizinkan.
- Proposal nonpublic tidak muncul melalui search, filter, URL langsung, maupun API public.
- Tidak ada embedded preview atau fitur pencegah screenshot pada public page.
- Download hanya tersedia untuk file yang sudah `Public Approved`.
- Filter dan search menghasilkan data yang konsisten serta dapat dipaginasi.

---

## 8. Spesifikasi halaman 2 — Submit Proposal

### Tujuan

Memfasilitasi karyawan PERURI yang menjadi peserta/inovator untuk membuat dan mengirim proposal IAKA.

### Authentication

- Wajib login melalui SSO/akun internal PERURI sesuai integrasi yang tersedia.
- Identitas karyawan dan unit kerja dapat diprefill dari directory/HR jika integrasi tersedia.
- User hanya dapat mengelola proposal miliknya atau proposal tim yang memang memiliki hak akses.

### Layout halaman

Halaman ini hanya berisi dua bagian utama sesuai permintaan:

#### 2.1 Proposal Baru

Form:

- Judul proposal — wajib.
- Tahun/periode lomba — wajib, hanya periode aktif yang dapat dipilih.
- Tema IAKA/kategori — wajib.
- Unit kerja pengusul — wajib, dapat diprefill.
- Peserta/tim — wajib; gunakan multi-select dari directory karyawan atau input yang divalidasi.
- Ringkasan inovasi — wajib, batas karakter/kata configurable.
- Ringkasan cost-benefit — configurable sesuai aturan lomba.
- Upload slide deck — PPT/PPTX, ukuran maksimum configurable, default 20 MB.
- Upload makalah — PDF, default maksimum 20 MB.
- Upload proposal — PDF, default maksimum 20 MB.
- Persetujuan pernyataan keaslian dan kelengkapan data — wajib sebelum submit.

Aksi:

- `Simpan Draft`.
- `Submit Proposal`.
- `Batal`.
- `Lihat aturan dan format dokumen`.

Validasi:

- Field wajib tidak boleh kosong.
- Validasi ekstensi, MIME type, ukuran, nama file, dan antivirus scan.
- File tidak boleh terenkripsi password jika sistem tidak dapat memprosesnya.
- Tampilkan progress upload dan pesan error yang mudah dipahami.
- Saat judul atau isi berpotensi mirip dengan proposal lama, tampilkan peringatan informatif. Peringatan tidak otomatis menolak submission.
- Setelah submit berhasil, proposal mendapat nomor ID unik dan status `Submitted` atau `Screening`.

#### 2.2 Riwayat Submission

Tampilkan proposal milik user/tim dalam tabel:

- Nomor proposal.
- Judul.
- Tahun/periode.
- Tanggal terakhir diperbarui.
- Tanggal submit.
- Status terkini.
- Kelengkapan dokumen.
- Aksi `Lihat Detail`.
- Aksi `Edit` hanya untuk draft atau proposal yang dikembalikan untuk perbaikan.

Status tidak ditampilkan sebagai timeline penuh di halaman ini. Gunakan link `Buka Monitoring Status` menuju halaman terpisah.

### Batasan yang harus dipatuhi

- Poin 3 `Status Submission` dipindahkan ke halaman baru **Monitoring Status Submission**.
- Poin 4 `Implementation / Replication & Evidence` tidak dibuat pada halaman user/inovator untuk MVP.
- Jangan membuat area upload evidence implementasi pada form submit.
- Jangan membuat user dapat melihat nilai juri, komentar internal, proposal peserta lain, atau hasil similarity internal yang bukan miliknya.

### Acceptance criteria

- User dapat menyimpan draft tanpa memaksa submit.
- User dapat submit jika validasi dokumen dan field terpenuhi.
- Riwayat hanya menampilkan proposal yang dapat diakses oleh user tersebut.
- Halaman tidak memuat card status timeline dan tidak memuat form implementation/evidence.

---

## 9. Subhalaman 2B — Monitoring Status Submission

### Tujuan

Memisahkan monitoring dari form submit agar user dapat memahami posisi proposal tanpa membuat halaman submit terlalu padat.

### Komponen

- Selector proposal milik user.
- Status badge dan tanggal perubahan terakhir.
- Timeline: `Draft` → `Submitted` → `Screening/Compliance` → `Review` → `Finalis` → `Pemenang` atau `Tidak Lolos`.
- Event log ringkas: waktu, status, keterangan yang boleh dilihat user.
- Kelengkapan dokumen.
- Feedback atau permintaan perbaikan dari admin yang ditujukan kepada user.
- Hasil tindakan similarity/compliance untuk proposal tersebut, dengan bahasa yang tidak menuduh dan tetap memerlukan review manusia.
- Tombol `Lengkapi/Perbaiki` jika periode revisi masih dibuka.
- Notifikasi tenggat dan status.

### Aturan privasi

- User hanya melihat proposal miliknya atau proposal tim yang ia miliki aksesnya.
- Jangan menampilkan identitas pelapor proposal lain, reviewer lain, nilai peserta lain, atau dokumen pembanding secara mentah.
- Jika ada similarity tinggi, tampilkan status, alasan ringkas, kata/frasa yang relevan, tindakan yang diminta, dan batas waktu sesuai keputusan admin.

---

## 10. Spesifikasi halaman 3 — Repository Innovation / Kaizen untuk admin

### Tujuan

Menjadi pusat monitoring seluruh data proposal, file, status lomba, status implementasi, kelengkapan, dan aktivitas repository.

### Komponen UI

- Search global.
- Filter: tahun, tema, kategori, unit pengusul, unit penerap, status lomba, status implementasi, nama peserta/tim, jenis konten, dan kelengkapan.
- Kartu KPI: total proposal, total file, total pemenang, total implemented, total replicated, dan proposal yang belum lengkap.
- Tabel repository:
  - Tahun.
  - ID/kode proposal.
  - Judul proposal.
  - Unit pengusul.
  - Tema/kategori.
  - Tim/inovator.
  - Jenis konten.
  - Status lomba.
  - Status implementasi.
  - Kelengkapan.
  - Tanggal update.
  - Aksi.
- Panel quick insight: top download, kelengkapan proposal, proposal terbaru, dan proposal yang perlu tindakan.
- Pagination, sorting, column visibility, export, dan bulk action dengan konfirmasi.

### Aksi admin

- Lihat detail record.
- Download file berdasarkan izin.
- Edit metadata.
- Menetapkan status public/internal.
- Menandai proposal untuk compliance review.
- Menghubungkan proposal dengan implementation record.
- Mengarsipkan dokumen.
- Membuka audit trail record.

### Acceptance criteria

- Semua proposal dapat dicari dan difilter tanpa mengurangi kontrol akses.
- Admin dapat membedakan status lomba dan status implementasi.
- Bulk action tidak boleh mengubah status sensitif tanpa confirmation modal dan audit log.

---

## 11. Spesifikasi halaman 4 — Penilaian & Pemenang untuk admin

### Tujuan

Mengelola batch penilaian, penugasan juri, input skor, jadwal presentasi, finalisasi, ranking, dan penetapan pemenang.

### Komponen

- Filter tahun, periode/batch, kategori, unit kerja, tahap penilaian, dan status.
- KPI: proposal dinilai, sedang dinilai, finalis, pemenang, juri aktif, dan persentase penilaian selesai.
- Tabel proposal dengan judul, unit, tim, kategori, tahap, nilai agregat, ranking, status, dan aksi `Lihat Penilaian`.
- Rubric penilaian yang dapat dikonfigurasi per periode.
- Bobot kriteria dan validasi nilai.
- Daftar juri: ketua juri, anggota, unit, status aktif, konflik kepentingan.
- Penugasan proposal kepada juri.
- Jadwal presentasi final, ruang/link, sesi, dan peserta.
- Top 10 proposal berdasarkan nilai.
- Distribusi nilai.
- Tombol `Export Rekap Penilaian`.
- Tombol `Finalisasi Penilaian`.
- Tombol `Tetapkan Pemenang`.

### Aturan bisnis

- Juri hanya dapat menilai proposal yang ditugaskan.
- Nilai yang sudah dikunci tidak dapat diedit kecuali admin membuka kembali dengan alasan.
- Penetapan pemenang memerlukan konfirmasi dan audit trail.
- Bila ada seri, gunakan aturan tie-breaker yang dikonfigurasi per periode.
- Pemenang dapat memiliki kategori dan peringkat yang berbeda.
- Perubahan pemenang setelah finalisasi memerlukan role khusus dan alasan wajib.

---

## 12. Spesifikasi halaman 5 — Compliance & Similarity Check untuk admin

### Tujuan

Membantu admin mendeteksi potensi kemiripan atau duplikasi proposal, memeriksa kelengkapan dokumen, mengelola review queue, dan menyampaikan tindakan kepada user/inovator.

### Fitur utama

#### 12.1 Perbandingan proposal

- Pilih Proposal A dan Proposal B atau gunakan kandidat otomatis.
- Ambil teks dari PDF, PPTX, dan format dokumen yang didukung.
- Tampilkan metadata kedua proposal: ID, judul, unit, inovator, tema, tahun, dan status.
- Hitung similarity score 0–100.
- Deteksi dan tampilkan matched keywords, frasa yang sama, tema yang sama, tujuan yang mirip, dan bagian dokumen yang berpotensi sama.
- Tampilkan highlight atau daftar potongan teks yang relevan secara terbatas; jangan menyalin seluruh isi dokumen ke user lain.
- Sediakan link ke file internal hanya bagi reviewer yang berwenang.

#### 12.2 Dashboard compliance

- Similarity alert.
- Potensi proposal duplikat.
- Dokumen belum lengkap.
- Makalah final belum disubmit.
- Policy compliance.
- Review selesai.
- Filter berdasarkan tahun, tema, unit, level similarity, status compliance, reviewer, dan tanggal.

#### 12.3 Review queue dan tindakan

- `Review` — membuka kasus untuk pemeriksaan manusia.
- `Flag` — menandai potensi kemiripan/duplikasi dengan alasan.
- `Minta Klarifikasi` — meminta penjelasan atau dokumen tambahan dari inovator.
- `Kembalikan untuk Perbaikan` — mengembalikan proposal ke user sesuai aturan periode.
- `Setujui Lolos Screening` — hanya bila reviewer menyimpulkan tidak ada masalah material.
- `Tandai Related Insight` — menghubungkan proposal sebagai referensi terkait tanpa menggabungkan atau menghapus proposal secara otomatis.
- `Perbarui Status Compliance`.
- `Generate Laporan` — menghasilkan laporan kasus dan histori tindakan.

### Threshold awal yang dapat dikonfigurasi

- 70–100: Similarity Tinggi — wajib review manusia.
- 40–69: Similarity Sedang — review sesuai kebijakan.
- 0–39: Similarity Rendah — tidak otomatis berarti bebas dari masalah.

Threshold, algoritma, dan bobot kata kunci harus dapat diubah admin dan dicatat dalam audit log.

### Pelaporan kepada user/inovator

Jika admin mengambil tindakan yang membutuhkan respons user:

- kirim notifikasi di aplikasi;
- kirim email bila fitur email aktif;
- tampilkan status pada Monitoring Status Submission;
- tampilkan alasan ringkas, tindakan yang diminta, daftar dokumen/keterangan yang harus diperbaiki, dan tenggat waktu;
- sediakan tombol `Kirim Klarifikasi` atau `Unggah Revisi` hanya jika aturan periode mengizinkan.

User tidak melihat proposal pembanding secara penuh, skor internal reviewer, atau catatan rahasia.

### Prinsip AI dan human review

Similarity berbasis AI/NLP hanya merupakan **alat bantu**. Sistem tidak boleh otomatis menyatakan plagiarisme, menjatuhkan sanksi, menolak proposal, atau menggabungkan proposal tanpa keputusan manusia yang berwenang.

---

## 13. Spesifikasi halaman 6 — Implementation / Replication untuk admin

### Tujuan

Memantau penerapan inovasi, replikasi lintas unit, evidence, manfaat, biaya, dan prioritas rollout setelah proposal dinyatakan finalis/pemenang/layak diimplementasikan.

### Data dan komponen

- Tahun.
- Unit asal.
- Unit penerap.
- Tema/kategori.
- Tahap implementasi: Planned, Pilot, Rollout, Replicated, Closed.
- Status: Not Started, In Progress, Blocked, Completed.
- Tanggal target dan tanggal aktual.
- PIC unit asal dan PIC unit penerap.
- Benefit tahunan.
- Cost implementasi.
- Evidence checklist.
- Potensi replikasi.
- Prioritas rollout.
- Risiko, hambatan, dan catatan.

### Tampilan

- KPI proposal terimplementasi, direplikasi, unit penerap, benefit tahunan, evidence lengkap, dan high-priority rollout.
- Tabel tracking implementasi.
- Progress stepper per proposal.
- Pipeline Pilot → Rollout → Replicated → Closed.
- Top proposal replikasi.
- Best cost-benefit.
- Completion evidence chart.

### Aturan ruang lingkup

- Modul ini **khusus admin** pada MVP.
- Jangan menambahkan form upload evidence implementation pada halaman Submit Proposal user.
- Admin dapat mencatat evidence berdasarkan dokumen yang diterima melalui proses resmi dan menghubungkannya ke proposal.
- Setiap perubahan tahap/status harus menyimpan aktor, waktu, alasan, dan sumber evidence.

---

## 14. Spesifikasi halaman 7 — Laporan & Analisa untuk admin

### Tujuan

Memberikan insight historis dan operasional untuk pengambilan keputusan program IAKA.

### Filter dan KPI

- Tahun/periode.
- Tema.
- Unit.
- Kategori.
- Status lomba.
- Status implementasi.
- Rentang tanggal.
- Total proposal/laporan.
- Insight generated.
- Trend positif.
- Total benefit.
- Rata-rata proposal per tema.
- Jumlah download report.

### Visualisasi

- Tren proposal per tahun.
- Proposal per unit.
- Komposisi tema/kategori.
- Implementasi per tahun.
- Ranking unit berdasarkan jumlah proposal.
- Benefit-cost summary.
- Rekap status implementasi.
- Top download.
- Distribusi pemenang dan finalis.
- Rekap similarity/compliance.

### Export

- Generate report.
- Export Excel/XLSX.
- Export CSV.
- Export PDF.
- Share link internal dengan masa berlaku dan permission.
- Simpan konfigurasi report yang sering digunakan.

Report harus menggunakan data hasil filter yang sama dengan tabel/visualisasi. Report besar dapat diproses asynchronous dan memberi notifikasi ketika selesai.

---

## 15. Spesifikasi halaman 8 — Arsip Dokumen untuk admin

### Tujuan

Mengelola seluruh dokumen proposal dan dokumen pendukung dengan metadata, status, versi, retensi, dan histori.

### Komponen

- Search kode dokumen, judul proposal, unit, uploader, dan kata kunci.
- Filter tahun, jenis dokumen, kategori, unit kerja, status arsip, dan rentang tanggal upload.
- KPI total arsip, slide deck, makalah, proposal, dokumen final, dan dokumen belum lengkap.
- Tabel kode dokumen, judul, jenis, tahun, unit, uploader, tanggal upload, status, dan aksi.
- Navigasi folder virtual: Semua Dokumen, Proposal, Makalah, Slide Deck, Dokumen Final, Dokumen Pendukung, Lainnya.
- Riwayat versi v1.0, v2.0, v3.0, dan status setiap versi.
- Metadata checksum/hash file untuk mendeteksi perubahan file.

### Aksi admin

- Download sesuai permission.
- Lihat metadata.
- Buka preview internal hanya bila kebijakan keamanan mengizinkan.
- Lihat versi.
- Tandai versi final.
- Bagikan link internal yang memiliki expiration.
- Pindahkan dokumen.
- Arsipkan ke recycle bin.
- Restore dari recycle bin jika memiliki izin.

### Aturan dokumen

- File baru tidak menimpa versi lama; sistem membuat versi baru.
- File harus melalui validasi tipe, ukuran, antivirus, dan checksum.
- Penghapusan permanen hanya untuk super admin dan membutuhkan konfirmasi berlapis.
- Status arsip tidak boleh menghapus record proposal utama.

---

## 16. Spesifikasi halaman 9 — Master Data, Sync, dan Backup untuk admin

### Master data

Sediakan daftar kelompok master data:

1. Tema IAKA.
2. Kategori.
3. Unit Kerja.
4. Status Lomba.
5. Status Implementasi.
6. Role Penilai.
7. Template Dokumen.
8. Periode Lomba.

Setiap kelompok memiliki kode, nama/label, deskripsi, status aktif/nonaktif, urutan, tanggal dibuat, pembuat, tanggal update, dan pengubah terakhir.

### Aksi master data

- Tambah data.
- Edit data.
- Nonaktifkan data.
- Impor data CSV/XLSX dengan template.
- Export data.
- Validasi duplikasi kode/nama.
- Tampilkan dependency sebelum data dinonaktifkan.
- Catat audit trail.

### Fitur Sync

Tambahkan panel atau toolbar `Sinkronisasi Data` di halaman yang sama:

- `Sync Now` untuk menjalankan sinkronisasi manual.
- Jadwal sinkronisasi berkala.
- Pilihan sumber data, misalnya directory unit kerja atau database proposal, sesuai integrasi yang tersedia.
- Dry run sebelum menerapkan perubahan.
- Ringkasan record baru, berubah, konflik, dan gagal.
- Conflict resolution: pilih data sumber, data lokal, atau review manual.
- Log sinkronisasi dan status job.
- Tombol reindex search setelah sync.

Jika sumber sinkronisasi belum tersedia, buat adapter/interface dan mock connector, bukan integrasi palsu.

### Fitur Backup dan Restore

- `Backup Now`.
- Backup penuh dan incremental.
- Jadwal backup.
- Status job, ukuran, waktu, checksum, dan lokasi penyimpanan.
- Retensi backup yang dapat dikonfigurasi.
- Enkripsi backup.
- Daftar restore point.
- `Restore` hanya untuk admin berizin.
- Sebelum restore, sistem membuat pre-restore backup otomatis.
- Wajib memasukkan alasan restore dan confirmation phrase.
- Preview perubahan/dry run sebelum restore jika memungkinkan.
- Validasi integritas setelah restore.
- Audit log lengkap.
- Setelah restore, sistem memberi notifikasi hasil dan menjalankan reindex/health check.

Target awal yang dapat dikonfigurasi: **RPO maksimal 24 jam** dan **RTO maksimal 4 jam**. Nilai produksi harus dikonfirmasi oleh tim infrastruktur dan keamanan PERURI.

---

## 17. Spesifikasi halaman 10 — Pengaturan admin dalam satu halaman vertikal

Halaman Pengaturan harus berupa **satu halaman vertikal** dengan 9 section/card. Jangan membuat 9 route terpisah. Gunakan anchor navigation atau sticky mini-navigation untuk berpindah ke setiap bagian.

### Sembilan bagian wajib

1. **Pengaturan Umum**
   - Nama sistem.
   - Bahasa.
   - Zona waktu.
   - Format tanggal.
   - Aktivasi multi-unit kerja.
   - Aktivasi penilaian multi-tahap.
   - Aktivasi similarity check.

2. **Workflow Lomba**
   - Tahap default.
   - Persetujuan akhir.
   - Urutan tahap dan status.
   - Aktif/nonaktif setiap tahapan.
   - Drag and drop urutan dengan audit log.

3. **Notifikasi**
   - Proposal baru.
   - Komentar/feedback.
   - Penilaian.
   - Approval.
   - Replikasi.
   - Implementasi.
   - Similarity alert.
   - Channel in-app dan email.

4. **Hak Akses**
   - Daftar user.
   - Daftar role.
   - Unit kerja.
   - Status aktif.
   - Tambah, edit, nonaktifkan user/role.
   - Permission matrix.

5. **Audit Trail**
   - Filter tanggal, aktor, modul, aktivitas, record, dan status.
   - Tampilkan before/after untuk perubahan penting.
   - Export audit log sesuai izin.
   - Audit log tidak dapat diedit oleh admin biasa.

6. **Email Reminder**
   - Aktif/nonaktif reminder.
   - Waktu pengiriman.
   - Hari pengiriman.
   - Penerima.
   - Topik reminder.
   - Template dan preview.
   - Retry serta log pengiriman.

7. **Branding**
   - Logo resmi PERURI.
   - Logo IAKA.
   - Favicon.
   - Warna primer/sekunder melalui design token.
   - Preview header.
   - Validasi format dan ukuran asset.

8. **Tanggal Periode**
   - Tahun aktif.
   - Tanggal mulai dan selesai.
   - Status periode.
   - Kunci periode sebelumnya.
   - Aturan fase submit/revisi/penilaian.

9. **Template Approval**
   - Jenis approval.
   - Template.
   - Deskripsi.
   - Placeholder field.
   - Preview.
   - Edit template.
   - Simpan dan versioning template.

### Perilaku halaman pengaturan

- Setiap section memiliki tombol `Simpan` sendiri atau satu tombol `Simpan Semua` dengan status perubahan.
- Tampilkan peringatan jika ada perubahan yang belum disimpan.
- Perubahan setting yang memengaruhi workflow memerlukan konfirmasi dan audit trail.
- Hanya role admin yang memiliki permission yang sesuai dapat mengubah section tertentu.

---

## 18. Workflow utama

### Workflow public knowledge sharing

`Buka dashboard tanpa login` → `Cari/filter proposal` → `Buka detail metadata` → `Download file yang Public Approved` → `Pelajari atau gunakan sebagai referensi replikasi`.

### Workflow submission

`Login karyawan` → `Proposal Baru` → `Simpan Draft` → `Validasi` → `Submit` → `Screening/Compliance` → `Review` → `Finalis` → `Pemenang/Tidak Lolos` → `Monitoring Status Submission`.

### Workflow similarity

`Proposal submitted` → `Ekstraksi teks` → `Analisis similarity dan keyword` → `Review queue` → `Reviewer memeriksa` → `Approve / Flag / Minta Klarifikasi / Kembalikan` → `Notifikasi user` → `Status diperbarui`.

### Workflow penilaian

`Admin membuat batch` → `Menetapkan rubric` → `Menetapkan juri` → `Juri memberi nilai` → `Nilai dikunci` → `Finalisasi` → `Tetapkan pemenang` → `Publikasi status yang diizinkan`.

### Workflow implementasi

`Admin memilih proposal layak diterapkan` → `Membuat implementation plan` → `Menentukan unit penerap dan PIC` → `Pilot` → `Rollout` → `Replicated` → `Closed` → `Catat benefit dan evidence`.

### Workflow backup

`Sync/dataset diperbarui` → `Validasi` → `Backup terjadwal/manual` → `Integrity check` → `Restore point tersedia` → `Restore terkontrol bila diperlukan` → `Health check dan audit`.

---

## 19. Functional requirements

| ID | Requirement | Prioritas |
|---|---|---|
| FR-001 | Sistem menyediakan public internal dashboard tanpa login dengan data yang sudah disetujui untuk publikasi | Must |
| FR-002 | Sistem menyaring data public di server/API, bukan hanya menyembunyikan data di frontend | Must |
| FR-003 | Sistem menyediakan SSO atau autentikasi internal bagi karyawan/inovator dan admin | Must |
| FR-004 | User dapat membuat, menyimpan, mengedit draft, dan submit proposal | Must |
| FR-005 | Sistem memvalidasi upload, ukuran, MIME type, antivirus, dan checksum | Must |
| FR-006 | Sistem memisahkan Riwayat Submission dan Monitoring Status Submission | Must |
| FR-007 | Sistem tidak menyediakan Implementation/Evidence upload pada area user di MVP | Must |
| FR-008 | Admin dapat mencari, memfilter, mengedit metadata, dan memonitor repository | Must |
| FR-009 | Admin dapat mengelola batch, rubric, juri, jadwal, nilai, finalisasi, dan pemenang | Must |
| FR-010 | Sistem menyediakan similarity analysis dan keyword matching sebagai alat bantu review | Must |
| FR-011 | Sistem mencatat tindakan compliance dan mengirimkan laporan/tindakan kepada user terkait | Must |
| FR-012 | Sistem tidak membuat keputusan plagiarisme atau penolakan otomatis tanpa human review | Must |
| FR-013 | Admin dapat memonitor implementation, replication, evidence, benefit, dan cost | Must |
| FR-014 | Admin dapat membuat laporan dan export Excel/CSV/PDF | Must |
| FR-015 | Admin dapat menyimpan versi, metadata, arsip, dan restore dokumen | Must |
| FR-016 | Admin dapat mengelola master data dengan import/export dan status aktif | Must |
| FR-017 | Admin dapat menjalankan sync, backup, restore, dan melihat job log | Must |
| FR-018 | Pengaturan memiliki tepat 9 section dalam satu halaman vertikal | Must |
| FR-019 | Sistem mencatat audit trail untuk aktivitas sensitif | Must |
| FR-020 | Sistem mengirim notifikasi in-app dan email sesuai konfigurasi | Should |
| FR-021 | Sistem menyediakan saved filter/report untuk admin | Should |
| FR-022 | Sistem menyediakan watermark file public jika kebijakan mengharuskan | Could |
| FR-023 | Sistem menyediakan AI-generated summary dengan review manusia | Could |

---

## 20. Model data inti

Gunakan relasi yang jelas dan ID unik. Berikut model minimum yang perlu disiapkan:

| Entitas | Data penting |
|---|---|
| User | id, employee_id, nama, email, unit_id, status, last_login |
| Role | id, nama role, permission |
| UserRole | user_id, role_id, scope unit/periode |
| UnitKerja | id, kode, nama, parent_id, status |
| Tema | id, kode, nama, deskripsi, status, urutan |
| Kategori | id, kode, nama, tema_id, status |
| PeriodeLomba | id, tahun, nama, tanggal mulai, tanggal selesai, status, locked |
| Proposal | id, kode, judul, tahun, periode_id, ringkasan, cost_benefit, tema_id, kategori_id, unit_id, status_lomba, visibility, created_by, submitted_at |
| ProposalMember | proposal_id, user_id, nama display, role dalam tim |
| ProposalFile | id, proposal_id, jenis, nama, storage_key, mime, size, checksum, version, visibility, scan_status |
| SubmissionEvent | proposal_id, status_from, status_to, actor_id, note_user, note_internal, created_at |
| ComplianceCheck | id, proposal_id, level, score, completeness, policy_status, reviewer_id, status, decision |
| SimilarityMatch | check_id, proposal_a_id, proposal_b_id, score, matched_keywords, matched_sections, algorithm_version |
| Reviewer/Jury | id, user_id, role, active_status |
| EvaluationBatch | id, periode_id, nama, rubric_version, status |
| EvaluationAssignment | batch_id, proposal_id, jury_id, status |
| EvaluationScore | assignment_id, criteria_id, score, comment, locked_at |
| Winner | proposal_id, batch_id, category_id, rank, award_type, finalized_by |
| ImplementationPlan | proposal_id, source_unit_id, target_unit_ids, phase, status, PIC, target_date, actual_date, benefit, cost |
| ImplementationEvidence | implementation_id, document_id, checklist_key, status, note |
| DocumentArchive | file_id, folder, archive_status, retention_date |
| MasterDataItem | group, code, label, description, active, sort_order |
| SyncJob | source, started_at, completed_at, status, counts, conflict_log |
| BackupJob | type, started_at, completed_at, status, size, checksum, retention_date |
| Notification | recipient_id, type, title, body, related_id, read_at, sent_at |
| AuditLog | actor, action, module, entity, entity_id, before_json, after_json, IP/device metadata, created_at |
| SystemSetting | key, value, section, version, updated_by |

Gunakan soft delete untuk record bisnis yang masih memiliki relasi. Jangan menghapus proposal hanya karena dokumen dipindahkan ke arsip.

---

## 21. API dan integrasi

Siapkan API layer yang terpisah dari UI. Endpoint harus menerapkan RBAC dan validasi server.

### Kelompok endpoint minimal

- `/api/public/dashboard`
- `/api/public/proposals`
- `/api/public/proposals/:id`
- `/api/public/files/:id/download`
- `/api/auth/*`
- `/api/user/proposals`
- `/api/user/proposals/:id/status`
- `/api/admin/repository`
- `/api/admin/evaluations`
- `/api/admin/compliance`
- `/api/admin/implementation`
- `/api/admin/reports`
- `/api/admin/archive`
- `/api/admin/master-data`
- `/api/admin/sync`
- `/api/admin/backups`
- `/api/admin/settings`
- `/api/notifications`
- `/api/audit-logs`

### Integrasi yang perlu disiapkan

- SSO/AD/LDAP/identity provider PERURI.
- Directory karyawan dan unit kerja.
- Email gateway internal.
- Object storage untuk file proposal dan arsip.
- Antivirus/malware scanner.
- Text extraction untuk PDF/PPTX.
- Search engine atau database full-text search.
- Optional: NLP/embedding service untuk similarity analysis.
- Scheduler/queue untuk report, similarity, sync, dan backup.

Jika integrasi belum memiliki kredensial atau spesifikasi resmi, gunakan interface dan mock service yang mudah diganti, jangan mengklaim sudah terhubung ke sistem produksi.

---

## 22. Keamanan dan privasi

- Gunakan HTTPS/TLS.
- Terapkan secure session, CSRF protection, XSS protection, SQL injection protection, rate limiting, dan secure headers.
- Terapkan server-side authorization pada setiap endpoint.
- Scan file sebelum disimpan atau dapat diunduh.
- Simpan file di object storage/private bucket; download melalui signed URL berumur pendek jika diperlukan.
- Pisahkan storage dan query untuk data public dan data internal.
- Enkripsi data sensitif saat transit dan saat tersimpan.
- Jangan menaruh token, password, atau kredensial pada source code.
- Redact data personal pada halaman public dan export public.
- Simpan audit trail dengan akses terbatas.
- Gunakan retention policy untuk dokumen dan log.
- Sediakan mekanisme pencabutan publikasi file.
- Similarity result harus diperlakukan sebagai data terbatas dan hanya dapat dilihat role yang berwenang.
- File download public harus memiliki policy visibility yang eksplisit.

---

## 23. Non-functional requirements

### Performa

- Target initial page load maksimal 3 detik pada kondisi jaringan internal normal.
- Search/filter target respons maksimal 2 detik untuk query biasa.
- Gunakan server-side pagination untuk tabel besar.
- Report, similarity, sync, dan backup berat diproses melalui background job.
- Tampilkan progress dan status job kepada user.

### Availability dan recovery

- Target awal availability 99,5% untuk dikonfirmasi tim infrastruktur.
- RPO dan RTO mengikuti konfigurasi backup, dengan target awal 24 jam/4 jam.
- Semua job backup dan restore memiliki health check.

### Responsive dan accessibility

- Desktop-first karena admin menggunakan layar kerja, tetapi tetap responsif untuk tablet dan mobile.
- Gunakan WCAG 2.1 AA sebagai target.
- Navigasi keyboard, focus state, label form, error message, kontras warna, dan ukuran teks harus jelas.
- Jangan menggunakan warna sebagai satu-satunya penanda status.
- Semua notifikasi penting harus tersedia dalam bentuk teks visual; jangan bergantung pada suara.
- Tabel memiliki mode kartu atau horizontal scroll yang nyaman pada layar kecil.
- File upload menampilkan status dan error yang dapat dibaca screen reader.

### Maintainability

- Gunakan TypeScript dan komponen UI reusable jika stack React/Next.js dipilih.
- Pisahkan komponen public, user, admin, dan shared.
- Gunakan design tokens untuk warna, spacing, typography, radius, dan shadow.
- Gunakan migration database, seed data, environment variables, dan automated tests.
- Tambahkan error boundary, empty state, loading state, skeleton, dan retry state.

---

## 24. Arahan UI/UX

- Gunakan layout sidebar untuk area admin dan header ringan untuk public.
- Aktifkan menu menggunakan warna primer dan aksen violet secukupnya.
- Gunakan kartu KPI yang ringkas, bukan memenuhi seluruh layar dengan angka.
- Gunakan tabel sebagai mode utama untuk data operasional.
- Gunakan badge status dengan label teks dan ikon.
- Sediakan empty state yang menjelaskan langkah berikutnya.
- Gunakan modal konfirmasi untuk finalisasi, penetapan pemenang, archive, sync, backup, dan restore.
- Gunakan toast untuk sukses/gagal, tetapi tetap tampilkan error penting di dekat field.
- Jangan menampilkan screenshot atau preview file pada dashboard public.
- Admin dapat memiliki panel detail dan tabel yang lebih padat daripada public.
- Judul halaman dan label menu harus konsisten dengan daftar urutan 1–10 di PRD.

### Design tokens awal

Gunakan token yang mudah diganti dengan brand guideline resmi:

- `--brand-navy`: dasar sidebar/header.
- `--brand-blue`: tombol utama, link, dan indikator aktif.
- `--brand-violet`: aksen IAKA dan secondary action.
- `--brand-magenta`: highlight atau status khusus.
- `--status-success`: implementasi/approved.
- `--status-warning`: perlu tindakan.
- `--status-danger`: alert/compliance.
- `--surface`: putih atau abu sangat terang.

Warna yang digunakan di prototype harus tetap memiliki kontras yang baik dan tidak boleh dianggap sebagai pengganti warna resmi PERURI sebelum brand asset disetujui.

---

## 25. Notifikasi

Event minimal:

- Draft berhasil disimpan.
- Proposal berhasil disubmit.
- Proposal dikembalikan untuk perbaikan.
- Dokumen belum lengkap.
- Similarity alert.
- Permintaan klarifikasi.
- Status compliance berubah.
- Proposal masuk tahap review.
- Proposal menjadi finalis.
- Pemenang ditetapkan.
- Jadwal presentasi berubah.
- Implementasi terlambat.
- Backup/sync/restore selesai atau gagal.

Setiap notifikasi memiliki jenis, penerima, judul, isi, waktu, status baca, link internal, dan audit log. Admin dapat mengatur channel pada section Notifikasi dan Email Reminder.

---

## 26. AI-assisted features — opsional dan harus direview manusia

Fitur berikut boleh disiapkan sebagai optional feature flag:

- similarity scoring dan candidate matching;
- keyword extraction;
- ringkasan proposal;
- rekomendasi kategori/tema;
- rekomendasi unit atau proposal terkait;
- pengelompokan insight replikasi;
- deteksi dokumen tidak lengkap berdasarkan checklist.

Aturan wajib:

- AI hanya memberi rekomendasi, skor, atau alert.
- Admin/reviewer tetap mengambil keputusan akhir.
- Tampilkan alasan atau indikator yang mendasari rekomendasi bila memungkinkan.
- Simpan algorithm/model version untuk audit.
- Jangan mengirim dokumen internal ke layanan AI eksternal tanpa persetujuan keamanan dan kebijakan PERURI.
- Jangan menggunakan AI untuk membuat keputusan otomatis yang merugikan user.

---

## 27. Acceptance criteria keseluruhan

### Public

- [ ] Dashboard dapat dibuka tanpa login dari akses jaringan yang diizinkan.
- [ ] Search, filter, tabel, kartu, dan download bekerja.
- [ ] Hanya proposal/file berstatus public-approved yang dapat ditemukan atau diunduh.
- [ ] Tidak ada preview dokumen, screenshot viewer, atau klaim anti-screenshot.

### User/inovator

- [ ] Login internal berjalan melalui provider yang dikonfigurasi atau mock service.
- [ ] Proposal Baru dan Riwayat Submission tersedia.
- [ ] Draft dapat disimpan dan dilanjutkan.
- [ ] Submit melakukan validasi field dan file.
- [ ] Monitoring Status Submission tersedia di route/halaman terpisah.
- [ ] Implementation/Replication & Evidence tidak muncul di area user pada MVP.

### Admin

- [ ] Modul 3 sampai 10 hanya dapat diakses role berwenang.
- [ ] Repository dapat difilter, dipaginasi, diekspor, dan diaudit.
- [ ] Penilaian, juri, ranking, finalisasi, dan penetapan pemenang dapat diuji.
- [ ] Similarity check menampilkan score, matched keywords, queue, aksi, dan histori.
- [ ] Hasil compliance dapat dikirim dan terlihat pada monitoring user terkait.
- [ ] Implementation admin dapat melacak unit asal, unit penerap, phase, benefit, cost, dan evidence.
- [ ] Laporan dapat dibuat dan diekspor.
- [ ] Arsip memiliki versi, status, metadata, dan restore terkontrol.
- [ ] Master data memiliki CRUD, import/export, sync, backup, restore, dan log.
- [ ] Pengaturan berupa satu halaman vertikal dengan tepat 9 section.

### Security dan quality

- [ ] Server-side authorization diuji untuk setiap role.
- [ ] File validation dan antivirus workflow diuji.
- [ ] Public API tidak membocorkan data internal.
- [ ] Aksi sensitif memiliki confirmation dan audit trail.
- [ ] Loading, empty, error, retry, dan success state tersedia.
- [ ] Responsive behavior diuji pada desktop, tablet, dan mobile.
- [ ] Unit test/integration test minimal tersedia untuk auth, proposal submit, permission, similarity result, export, backup, dan restore.

---

## 28. Tahapan pengerjaan yang disarankan

### Tahap 1 — Foundation dan design system

- Setup project, routing, database schema, authentication abstraction, RBAC, design tokens, logo asset slot, layout public/user/admin.

### Tahap 2 — Public dashboard dan user submission

- Dashboard public, repository public, search/filter, download policy, Proposal Baru, Riwayat Submission, dan Monitoring Status Submission.

### Tahap 3 — Admin repository dan workflow

- Repository admin, status workflow, compliance queue, evaluation, jury, finalization, dan winner.

### Tahap 4 — Similarity, implementation, reporting, archive

- File extraction, similarity review, notification to user, implementation/replication, reports, archives, exports.

### Tahap 5 — Master data, sync, backup, settings

- Master data CRUD/import/export, sync jobs, backup/restore, audit trail, 9-section settings page.

### Tahap 6 — Hardening dan UAT

- Security testing, permission testing, performance, accessibility, backup recovery test, UAT dengan admin dan perwakilan karyawan/inovator.

---

## 29. Asumsi yang perlu dikonfirmasi setelah prototype

1. Metode SSO/identity provider yang akan digunakan.
2. Batas jaringan untuk istilah “public internal”.
3. Asset logo PERURI terbaru dan brand guideline resmi.
4. Sumber data untuk fitur Sync.
5. Lokasi object storage dan kebijakan retensi dokumen.
6. Rubric, bobot, dan aturan tie-breaker penilaian.
7. Threshold similarity dan format laporan compliance.
8. Aturan siapa yang dapat melihat nama inovator pada public repository.
9. Aturan periode revisi setelah proposal dikembalikan.
10. Target availability, RPO, RTO, dan jadwal backup produksi.

Jika jawaban belum tersedia, gunakan konfigurasi mock/default yang jelas dan sediakan halaman admin untuk mengubahnya nanti. Jangan menghentikan pembuatan prototype hanya karena integrasi produksi belum tersedia.

---

## 30. Output yang diminta dari coding AI

Hasil akhir prototype harus mencakup:

- aplikasi web responsive;
- 10 top-level module sesuai urutan PRD;
- route terpisah untuk Monitoring Status Submission sebagai submodul user;
- role switch/demo login untuk public, inovator, admin, reviewer, dan juri;
- data demo dan seed script;
- komponen reusable;
- validasi form dan file;
- simulated API atau backend yang jelas batasnya;
- audit log demo;
- export demo;
- sync/backup/restore flow demo dengan warning yang jelas;
- README cara menjalankan aplikasi;
- daftar environment variables;
- acceptance checklist;
- catatan fitur production yang masih membutuhkan integrasi PERURI.

Prioritaskan fungsi, keamanan, dan kejelasan alur. Gunakan UI referensi yang diberikan sebagai inspirasi layout, tetapi ikuti batasan PRD ini, terutama: **public tanpa login, file public-approved saja, tanpa preview/screenshot viewer public, status submission di halaman terpisah, implementation user ditunda, admin-only untuk modul 3–10, sync/backup di Master Data, dan 9 section Pengaturan dalam satu halaman vertikal.**
