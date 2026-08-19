// Mock Data Realistis untuk IAKA HUB 360° — Repositori Inovasi & Kaizen PERURI
// Berisi data lengkap untuk 10 modul top-level + 1 submodul + 5 Kategori User

export const DEFAULT_USERS = [
  {
    id: "USR-001",
    npk: "108422",
    name: "Andi Pratama, S.T.",
    email: "andi.pratama@peruri.co.id",
    password: "password123",
    role: "innovator",
    roleLabel: "Inovator (Ketua Tim)",
    unit: "Divisi Produksi Uang RI",
    phone: "081234567890",
    teamName: "Tim Visionary Peruri",
    avatar: "AP"
  },
  {
    id: "USR-002",
    npk: "104519",
    name: "Dr. Ir. Hendro Wicaksono, M.Sc.",
    email: "hendro.w@peruri.co.id",
    password: "password123",
    role: "jury",
    roleLabel: "Dewan Juri IAKA",
    unit: "Direktorat Operasi",
    phone: "081198765432",
    avatar: "HW"
  },
  {
    id: "USR-003",
    npk: "106830",
    name: "Dr. Pratomo, S.Kom., M.T.",
    email: "pratomo.comp@peruri.co.id",
    password: "password123",
    role: "reviewer",
    roleLabel: "Reviewer Compliance & Screening",
    unit: "Divisi Pengawasan Internal & Mutu",
    phone: "081345678901",
    avatar: "PR"
  },
  {
    id: "USR-004",
    npk: "102144",
    name: "Bambang Hariyanto, S.E.",
    email: "admin.psp@peruri.co.id",
    password: "password123",
    role: "admin_psp",
    roleLabel: "Admin PSP (Pengembangan Sistem & Prosedur)",
    unit: "Divisi Pengembangan Sistem & Prosedur (PSP)",
    phone: "081211223344",
    avatar: "BH"
  },
  {
    id: "USR-005",
    npk: "101007",
    name: "Fajar Nugraha, S.Kom.",
    email: "sysadmin@peruri.co.id",
    password: "password123",
    role: "admin_it",
    roleLabel: "Admin IT (Super Administrator)",
    unit: "Divisi IT Enterprise & Infrastruktur",
    phone: "081100110011",
    avatar: "FN"
  }
];

export const INITIAL_PROPOSALS = [
  {
    id: "IAKA-2024-045",
    kode: "IAKA-2024-045",
    judul: "Optimasi Parameter Reaksi pada Proses Produksi Kertas Security",
    tahun: 2024,
    periodeId: "PER-2024",
    periodeNama: "IAKA 2024",
    tema: "Produksi",
    kategori: "Produksi",
    unitPengusul: "Divisi Produksi Kertas",
    unitPenerap: "Divisi Produksi Kertas",
    inovator: "Tim Kertas Prima",
    ringkasan: "Inovasi untuk meningkatkan yield dan menurunkan cacat produksi kertas security.",
    masalah: "Tingginya variasi parameter suhu dan reaksi kimia pada proses pembuburan pulp kertas sekuriti yang berpotensi menghasilkan cacat mikro.",
    manfaat: "Meningkatkan yield produksi kertas sekuriti hingga 98.4% dan mengurangi limbah scrap serat kertas sebesar 15 ton/tahun.",
    costBenefit: "Investasi Kontrol Sistem: Rp 120 Juta | Efisiensi Bahan Baku: Rp 1.45 Miliar/tahun.",
    statusLomba: "Pemenang",
    statusImplementasi: "Implemented",
    visibility: "Public Approved",
    completeness: 100,
    similarityScore: 10,
    similarityLevel: "Rendah",
    createdAt: "2024-02-15T08:30:00Z",
    submittedAt: "2024-02-28T14:15:00Z",
    updatedAt: "2024-11-10T10:00:00Z",
    createdBy: "kertas.prima@peruri.co.id",
    tags: ["Kertas Security", "Produksi", "Yield", "Optimasi"],
    files: [
      {
        id: "F-045-1",
        nama: "Slide_Deck_Optimasi_Parameter_Kertas_Security.pptx",
        jenis: "Slide Deck (PPTX)",
        ukuran: "8.5 MB",
        mime: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
        checksum: "sha256:d8a9f0e1c2b3a4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9",
        version: "v1.0",
        visibility: "Public Approved",
        scanStatus: "Clean",
        downloadCount: 512
      },
      {
        id: "F-045-2",
        nama: "Makalah_Optimasi_Parameter_Kertas_Security.pdf",
        jenis: "Makalah (PDF)",
        ukuran: "4.2 MB",
        mime: "application/pdf",
        checksum: "sha256:a1b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2",
        version: "v1.0",
        visibility: "Public Approved",
        scanStatus: "Clean",
        downloadCount: 198
      }
    ]
  },
  {
    id: "IAKA-2023-018",
    kode: "IAKA-2023-018",
    judul: "Penghematan Energi Listrik pada Sistem HVAC di Gedung PERURI",
    tahun: 2023,
    periodeId: "PER-2023",
    periodeNama: "IAKA 2023",
    tema: "Utilities",
    kategori: "Utilities",
    unitPengusul: "Divisi Umum & Fasilitas",
    unitPenerap: "Divisi Umum & Fasilitas",
    inovator: "Tim Efisiensi Energi",
    ringkasan: "Mengurangi konsumsi energi dengan optimalisasi setting dan jadwal operasional.",
    masalah: "Sistem chiller beroperasi dengan setpoint konstan 24 jam tanpa adaptasi terhadap beban occupancy gedung dan temperatur cuaca luar.",
    manfaat: "Menekan konsumsi daya HVAC hingga 22% dan mengurangi emisi karbon gedung perkantoran PERURI.",
    costBenefit: "Investasi Smart Timer & Sensor: Rp 75 Juta | Penghematan Rekening Listrik: Rp 860 Juta/tahun.",
    statusLomba: "Implemented",
    statusImplementasi: "Implemented",
    visibility: "Public Approved",
    completeness: 100,
    similarityScore: 12,
    similarityLevel: "Rendah",
    createdAt: "2023-03-10T09:00:00Z",
    submittedAt: "2023-03-25T15:00:00Z",
    updatedAt: "2023-10-20T11:00:00Z",
    createdBy: "energi.hvac@peruri.co.id",
    tags: ["HVAC", "Utilities", "Hemat Energi", "Green Building"],
    files: [
      {
        id: "F-018-1",
        nama: "Makalah_Penghematan_Energi_HVAC_PERURI.pdf",
        jenis: "Makalah (PDF)",
        ukuran: "5.4 MB",
        mime: "application/pdf",
        checksum: "sha256:b2c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3",
        version: "v2.0",
        visibility: "Public Approved",
        scanStatus: "Clean",
        downloadCount: 438
      }
    ]
  },
  {
    id: "IAKA-2023-029",
    kode: "IAKA-2023-029",
    judul: "Digitalisasi Proses Pengajuan Barang di Logistik",
    tahun: 2023,
    periodeId: "PER-2023",
    periodeNama: "IAKA 2023",
    tema: "Logistik",
    kategori: "Logistik",
    unitPengusul: "Divisi Logistik",
    unitPenerap: "Divisi Logistik",
    inovator: "Tim Logistik Digital",
    ringkasan: "Sistem digital untuk percepatan proses dan transparansi pengajuan barang.",
    masalah: "Formulir permintaan barang gudang berbasis kertas memerlukan paraf manual berjenjang yang memakan waktu hingga 3-5 hari kerja.",
    manfaat: "Memangkas siklus pengajuan barang menjadi kurang dari 4 jam dengan notifikasi tracking real-time.",
    costBenefit: "Pengembangan Internal: Rp 35 Juta | Efisiensi Waktu Kerja: 1.200 man-hours/tahun.",
    statusLomba: "Finalis",
    statusImplementasi: "Rollout",
    visibility: "Public Approved",
    completeness: 100,
    similarityScore: 8,
    similarityLevel: "Rendah",
    createdAt: "2023-02-20T10:00:00Z",
    submittedAt: "2023-03-05T16:30:00Z",
    updatedAt: "2023-09-15T09:30:00Z",
    createdBy: "logistik.digital@peruri.co.id",
    tags: ["Logistik", "Digitalisasi", "Workflow", "Procurement"],
    files: [
      {
        id: "F-029-1",
        nama: "Proposal_Digitalisasi_Pengajuan_Logistik.pdf",
        jenis: "Proposal (PDF)",
        ukuran: "3.7 MB",
        mime: "application/pdf",
        checksum: "sha256:c3d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4",
        version: "v1.0",
        visibility: "Public Approved",
        scanStatus: "Clean",
        downloadCount: 367
      }
    ]
  },
  {
    id: "IAKA-2022-014",
    kode: "IAKA-2022-014",
    judul: "Inovasi Ink Low Odor untuk Kenyamanan Operator Cetak",
    tahun: 2022,
    periodeId: "PER-2022",
    periodeNama: "IAKA 2022",
    tema: "R&D",
    kategori: "R&D",
    unitPengusul: "Divisi Litbang & Inovasi",
    unitPenerap: "Divisi Produksi Uang RI",
    inovator: "Tim Riset Ink",
    ringkasan: "Pengembangan tinta low odor yang lebih aman dan ramah lingkungan.",
    masalah: "Emisi bau pelarut organik pada ruang cetak offset yang memerlukan ventilasi ekstra dan berisiko terhadap kenyamanan operator kerja.",
    manfaat: "Menurunkan kadar VOC udara hingga 76% serta meningkatkan indeks kepuasan K3 lingkungan kerja produksi.",
    costBenefit: "Formulasi R&D Mandiri: Rp 90 Juta | Penghematan Pengadaan Tinta Impor: Rp 950 Juta/tahun.",
    statusLomba: "Pemenang",
    statusImplementasi: "Replicated",
    visibility: "Public Approved",
    completeness: 100,
    similarityScore: 14,
    similarityLevel: "Rendah",
    createdAt: "2022-03-01T08:00:00Z",
    submittedAt: "2022-03-18T14:00:00Z",
    updatedAt: "2022-10-10T10:00:00Z",
    createdBy: "riset.ink@peruri.co.id",
    tags: ["R&D", "Tinta Cetak", "Low Odor", "K3", "Green Industry"],
    files: [
      {
        id: "F-014-1",
        nama: "Makalah_Inovasi_Ink_Low_Odor.pdf",
        jenis: "Makalah (PDF)",
        ukuran: "4.9 MB",
        mime: "application/pdf",
        checksum: "sha256:d4e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5",
        version: "v1.0",
        visibility: "Public Approved",
        scanStatus: "Clean",
        downloadCount: 311
      }
    ]
  },
  {
    id: "IAKA-2022-051",
    kode: "IAKA-2022-051",
    judul: "5S Digital Workspace untuk Efisiensi Administrasi",
    tahun: 2022,
    periodeId: "PER-2022",
    periodeNama: "IAKA 2022",
    tema: "Support",
    kategori: "Support",
    unitPengusul: "Divisi Sumber Daya Manusia",
    unitPenerap: "Divisi Sumber Daya Manusia",
    inovator: "Tim Smart Office",
    ringkasan: "Penerapan 5S digital untuk kerapian dokumen dan kenyamanan kerja.",
    masalah: "Penyimpanan arsip digital yang tersebar di lokal PC tanpa standarisasi penamaan dan struktur folder terpusat.",
    manfaat: "Waktu pencarian dokumen berkurang dari 15 menit menjadi di bawah 30 detik serta kepatuhan audit arsip 100%.",
    costBenefit: "Biaya Pelatihan & Tool: Rp 15 Juta | Efisiensi Waktu Karyawan: Rp 320 Juta/tahun.",
    statusLomba: "Implemented",
    statusImplementasi: "Implemented",
    visibility: "Public Approved",
    completeness: 100,
    similarityScore: 6,
    similarityLevel: "Rendah",
    createdAt: "2022-02-10T09:00:00Z",
    submittedAt: "2022-02-25T15:30:00Z",
    updatedAt: "2022-09-20T11:00:00Z",
    createdBy: "smart.office@peruri.co.id",
    tags: ["5S Digital", "Support", "Administrasi", "Kearsipan"],
    files: [
      {
        id: "F-051-1",
        nama: "Slide_Deck_5S_Digital_Workspace.pptx",
        jenis: "Slide Deck (PPTX)",
        ukuran: "11.2 MB",
        mime: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
        checksum: "sha256:e5f6a7b8c9d0e1f2a3b4c5d6e7f8a9b0c1d2e3f4a5b6c7d8e9f0a1b2c3d4e5f6",
        version: "v1.0",
        visibility: "Public Approved",
        scanStatus: "Clean",
        downloadCount: 279
      }
    ]
  },

  {
    id: "IAKA-2026-001",
    kode: "IAKA-2026-001",
    judul: "Implementasi Sistem Otomasi Inspeksi Visual Uang Kertas Berbasis AI (Computer Vision)",
    tahun: 2026,
    periodeId: "PER-2026",
    periodeNama: "IAKA 2026 (Aktif)",
    tema: "Digitalisasi & Otomasi",
    kategori: "Inovasi Proses",
    unitPengusul: "Divisi Produksi Uang RI",
    unitPenerap: "Divisi Produksi Uang RI & Divisi Quality Assurance",
    inovator: "Tim Visionary Peruri (Andi Pratama, Budi Santoso, Siti Rahma)",
    ringkasan: "Penerapan sistem computer vision deep learning terintegrasi pada mesin sortir uang kertas untuk mendeteksi cacat mikro cetak intaglio dan offset secara real-time dengan akurasi 99.8%.",
    masalah: "Inspeksi manual berpotensi menghasilkan false-negative akibat fatigue operator pada shift malam dan keterbatasan kecepatan sortir manual (maksimal 1.200 bilyet/menit).",
    manfaat: "Meningkatkan kecepatan sortir hingga 2.500 bilyet/menit, menurunkan tingkat cacat lolos ke pasar sebesar 94%, serta efisiensi biaya operasional sortir sebesar Rp 1,85 Miliar/tahun.",
    costBenefit: "Biaya Implementasi: Rp 450 Juta | Estimasi Penghematan Tahunan: Rp 1,85 Miliar (ROI 311% dalam 12 bulan).",
    statusLomba: "Finalis",
    statusImplementasi: "Pilot",
    visibility: "Public Approved",
    completeness: 100,
    similarityScore: 18,
    similarityLevel: "Rendah",
    createdAt: "2026-01-15T08:30:00Z",
    submittedAt: "2026-01-20T14:15:00Z",
    updatedAt: "2026-02-01T10:00:00Z",
    createdBy: "andi.pratama@peruri.co.id",
    tags: ["AI", "Computer Vision", "Uang Kertas", "Quality Assurance", "Otomasi"],
    files: [
      {
        id: "F-001-1",
        nama: "Makalah_Final_AI_Inspeksi_Visual_2026.pdf",
        jenis: "Makalah (PDF)",
        ukuran: "4.8 MB",
        mime: "application/pdf",
        checksum: "sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
        version: "v2.0",
        visibility: "Public Approved",
        scanStatus: "Clean",
        downloadCount: 142
      },
      {
        id: "F-001-2",
        nama: "Slide_Presentasi_AI_Inspeksi_Visual.pptx",
        jenis: "Slide Deck (PPTX)",
        ukuran: "12.4 MB",
        mime: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
        checksum: "sha256:8f434346648f6b96df89dda901c5176b10a6d83961dd3c1ac88b59b2dc327aa4",
        version: "v1.0",
        visibility: "Public Approved",
        scanStatus: "Clean",
        downloadCount: 89
      },
      {
        id: "F-001-3",
        nama: "Proposal_Awal_Spesifikasi_Teknis_Internal.pdf",
        jenis: "Proposal (PDF)",
        ukuran: "3.2 MB",
        mime: "application/pdf",
        checksum: "sha256:ca978112ca1bbdcafac231b39a23dc4da786eff8147c4e72b9807785afee48bb",
        version: "v1.0",
        visibility: "Internal Only",
        scanStatus: "Clean",
        downloadCount: 12
      }
    ]
  },
  {
    id: "IAKA-2025-012",
    kode: "IAKA-2025-012",
    judul: "Smart Micro-Hologram Interlock System untuk Pengamanan Dokumen Sekuriti Tinggi",
    tahun: 2025,
    periodeId: "PER-2025",
    periodeNama: "IAKA 2025",
    tema: "Smart Security & High-Tech",
    kategori: "Inovasi Produk",
    unitPengusul: "Divisi Riset & Pengembangan Produk Sekuriti",
    unitPenerap: "Divisi Percetakan Dokumen Sekuriti",
    inovator: "Tim Sekuriti Cerdas (Dian Permata, Hendra Wijaya)",
    ringkasan: "Teknologi micro-hologram dinamis berlapis yang bereaksi terhadap sinar UV dan sudut polarisasi tertentu, didesain untuk mencegah pemalsuan dokumen paspor dan sertifikat tanah elektronik.",
    masalah: "Kebutuhan fitur anti-counterfeiting yang mudah diverifikasi secara kasat mata namun mustahil direplikasi dengan scanner resolusi tinggi konvensional.",
    manfaat: "Meningkatkan daya saing produk cetak sekuriti PERURI di pasar internasional serta peningkatan margin produk sekuriti sebesar 14%.",
    costBenefit: "Investasi R&D: Rp 320 Juta | Estimasi Pendapatan Kontrak Tambahan: Rp 4,2 Miliar/tahun.",
    statusLomba: "Pemenang (Gold)",
    statusImplementasi: "Rollout",
    visibility: "Public Approved",
    completeness: 100,
    similarityScore: 12,
    similarityLevel: "Rendah",
    createdAt: "2025-02-10T09:00:00Z",
    submittedAt: "2025-02-28T16:00:00Z",
    updatedAt: "2025-11-20T11:00:00Z",
    createdBy: "dian.permata@peruri.co.id",
    tags: ["Hologram", "Security Printing", "Anti-Counterfeit", "Paspor", "Sertifikat"],
    files: [
      {
        id: "F-012-1",
        nama: "Makalah_Smart_Micro_Hologram_2025.pdf",
        jenis: "Makalah (PDF)",
        ukuran: "6.1 MB",
        mime: "application/pdf",
        checksum: "sha256:4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a",
        version: "v2.0",
        visibility: "Public Approved",
        scanStatus: "Clean",
        downloadCount: 235
      }
    ]
  },
  {
    id: "IAKA-2025-028",
    kode: "IAKA-2025-028",
    judul: "Kaizen Reduksi Limbah Tinta Intaglio melalui Sirkulasi Pemulihan Terkendali (Ink Recovery Loop)",
    tahun: 2025,
    periodeId: "PER-2025",
    periodeNama: "IAKA 2025",
    tema: "Efisiensi Biaya & Green Industry",
    kategori: "Kaizen",
    unitPengusul: "Divisi Produksi Uang RI (Seksi Cetak Intaglio)",
    unitPenerap: "Divisi Produksi Uang RI & Divisi K3 & Lingkungan Hidup",
    inovator: "Tim Kaizen Karawang Hijau (Eko Prasetyo, Agus Salim, Rina Wahyuni)",
    ringkasan: "Modifikasi jalur penampung residu tinta intaglio dengan filter presisi dan pompa sirkulasi tertutup untuk memanfaatkan kembali 28% sisa tinta murni tanpa menurunkan viskositas cetak.",
    masalah: "Tingginya volume limbah B3 tinta intaglio (mencapai 140 kg/bulan) yang memerlukan biaya pengolahan limbah tinggi dan pemborosan bahan baku impor.",
    manfaat: "Mengurangi pembuangan limbah B3 hingga 40 ton/tahun dan menghemat belanja bahan baku tinta sebesar Rp 1,2 Miliar per tahun.",
    costBenefit: "Biaya Pembuatan Alat: Rp 45 Juta | Penghematan Tinta & Pengolahan B3: Rp 1,2 Miliar/tahun (Payback period 14 hari).",
    statusLomba: "Pemenang (Silver)",
    statusImplementasi: "Replicated",
    visibility: "Public Approved",
    completeness: 100,
    similarityScore: 8,
    similarityLevel: "Rendah",
    createdAt: "2025-03-01T10:00:00Z",
    submittedAt: "2025-03-15T15:30:00Z",
    updatedAt: "2025-10-15T09:30:00Z",
    createdBy: "eko.prasetyo@peruri.co.id",
    tags: ["Kaizen", "Tinta Intaglio", "Green Industry", "Reduksi Limbah", "Efisiensi Biaya"],
    files: [
      {
        id: "F-028-1",
        nama: "Laporan_Kaizen_Ink_Recovery_Loop.pdf",
        jenis: "Makalah (PDF)",
        ukuran: "3.9 MB",
        mime: "application/pdf",
        checksum: "sha256:ef2d127de37b942baad06145e54b0c619a1f22327b2ebbcfbec78f5564afe39d",
        version: "v1.0",
        visibility: "Public Approved",
        scanStatus: "Clean",
        downloadCount: 310
      }
    ]
  },
  {
    id: "IAKA-2026-004",
    kode: "IAKA-2026-004",
    judul: "Platform Otomasi Meterai Elektronik API Gateway Terpadu dengan Smart Throttling",
    tahun: 2026,
    periodeId: "PER-2026",
    periodeNama: "IAKA 2026 (Aktif)",
    tema: "Digitalisasi & Otomasi",
    kategori: "Inovasi Bisnis Digital",
    unitPengusul: "Divisi Solusi Digital & IT Enterprise",
    unitPenerap: "Divisi Solusi Digital & Customer Service",
    inovator: "Tim Digital Engine (Fajar Ramadhan, Gita Savitri)",
    ringkasan: "Arsitektur gateway microservices elastis dengan algoritma distributed rate-limiting untuk menjamin SLA pembubuhan e-meterai 99.99% saat puncak pelaporan SPT dan rekrutmen CASN nasional.",
    masalah: "Lonjakan beban transaksi mendadak hingga 10.000 TPS yang sempat menyebabkan antrean pembubuhan dan latensi di atas 5 detik.",
    manfaat: "Menekan waktu respons pembubuhan di bawah 300 ms, zero-downtime, dan kepuasan enterprise client meningkat hingga skor CSAT 96%.",
    costBenefit: "Biaya Optimasi Cloud: Rp 120 Juta | Pencegahan Penalti SLA: Rp 800 Juta/tahun.",
    statusLomba: "Review",
    statusImplementasi: "Planned",
    visibility: "Internal Only",
    completeness: 90,
    similarityScore: 45,
    similarityLevel: "Sedang",
    createdAt: "2026-01-18T11:00:00Z",
    submittedAt: "2026-01-25T17:00:00Z",
    updatedAt: "2026-02-05T14:20:00Z",
    createdBy: "fajar.ramadhan@peruri.co.id",
    tags: ["E-Meterai", "API Gateway", "Digital Signature", "Cloud", "SLA"],
    files: [
      {
        id: "F-004-1",
        nama: "Makalah_EMeterai_Gateway_v1.pdf",
        jenis: "Makalah (PDF)",
        ukuran: "5.2 MB",
        mime: "application/pdf",
        checksum: "sha256:7c9e7c1494b2684ab7c19d6e80f376687ce53f5ec3380dac3c4dec2c6a804f7a",
        version: "v1.0",
        visibility: "Internal Only",
        scanStatus: "Clean",
        downloadCount: 5
      }
    ]
  },
  {
    id: "IAKA-2026-009",
    kode: "IAKA-2026-009",
    judul: "Sistem Pemantauan Suhu dan Kelembapan Ruang Cetak Uang Berbasis IoT Multi-Sensor",
    tahun: 2026,
    periodeId: "PER-2026",
    periodeNama: "IAKA 2026 (Aktif)",
    tema: "Efisiensi Biaya & Green Industry",
    kategori: "Inovasi Proses",
    unitPengusul: "Divisi Teknik & Pemeliharaan",
    unitPenerap: "Divisi Produksi Uang RI",
    inovator: "Tim IoT Peruri (Irfan Hakim, Kurniawan)",
    ringkasan: "Implementasi 64 node sensor nirkabel LoRaWAN di seluruh hall produksi cetak uang untuk mengontrol HVAC otomatis sehingga menjaga stabilitas dimensi kertas sekuriti (shrinkage control).",
    masalah: "Fluktuasi suhu dan kelembapan ruangan sering mengakibatkan register cetak meleset (mis-registration) hingga membuang lembar kertas berharga.",
    manfaat: "Menurunkan reject kertas akibat mis-register cetak sebesar 18% dan menghemat konsumsi listrik pendingin ruangan sebesar 120.000 kWh/tahun.",
    costBenefit: "Investasi Sensor: Rp 85 Juta | Penghematan Listrik & Bahan Baku: Rp 540 Juta/tahun.",
    statusLomba: "Screening",
    statusImplementasi: "Planned",
    visibility: "Internal Only",
    completeness: 100,
    similarityScore: 78,
    similarityLevel: "Tinggi",
    similarityFlagReason: "Terdeteksi kemiripan kata kunci dan rancangan sensor dengan proposal IAKA-2024-031 (Sistem Monitoring IoT Ruang Cetak). Perlu verifikasi kebaruan komponen LoRaWAN.",
    createdAt: "2026-02-01T09:00:00Z",
    submittedAt: "2026-02-08T13:45:00Z",
    updatedAt: "2026-02-10T16:00:00Z",
    createdBy: "irfan.hakim@peruri.co.id",
    tags: ["IoT", "LoRaWAN", "HVAC", "Suhu Kelembapan", "Presisi Cetak"],
    files: [
      {
        id: "F-009-1",
        nama: "Proposal_IoT_Monitoring_Suhu_2026.pdf",
        jenis: "Proposal (PDF)",
        ukuran: "4.1 MB",
        mime: "application/pdf",
        checksum: "sha256:1a2b3c4d5e6f7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b7c8d9e0f1a2b",
        version: "v1.0",
        visibility: "Internal Only",
        scanStatus: "Clean",
        downloadCount: 3
      }
    ]
  },
  {
    id: "IAKA-2024-031",
    kode: "IAKA-2024-031",
    judul: "Sistem Sensor Lingkungan dan Pemantauan HVAC Terpadu di Gedung Produksi",
    tahun: 2024,
    periodeId: "PER-2024",
    periodeNama: "IAKA 2024",
    tema: "Efisiensi Biaya & Green Industry",
    kategori: "Inovasi Proses",
    unitPengusul: "Divisi Fasilitas & Umum",
    unitPenerap: "Divisi Fasilitas & Umum",
    inovator: "Tim Gedung Cerdas (Bambang Susilo)",
    ringkasan: "Pemasangan sensor kabel RS-485 untuk memonitor suhu chiller dan AHU utama di gedung produksi Karawang.",
    masalah: "Ketiadaan data log digital suhu chiller.",
    manfaat: "Pemantauan status chiller terpusat di control room.",
    costBenefit: "Investasi: Rp 60 Juta | Manfaat Operasional.",
    statusLomba: "Finalis",
    statusImplementasi: "Completed",
    visibility: "Public Approved",
    completeness: 100,
    similarityScore: 0,
    similarityLevel: "Rendah",
    createdAt: "2024-02-10T08:00:00Z",
    submittedAt: "2024-02-25T14:00:00Z",
    updatedAt: "2024-10-10T10:00:00Z",
    createdBy: "bambang.susilo@peruri.co.id",
    tags: ["HVAC", "Sensor", "Chiller", "Fasilitas"],
    files: [
      {
        id: "F-031-1",
        nama: "Makalah_Sensor_HVAC_2024.pdf",
        jenis: "Makalah (PDF)",
        ukuran: "2.8 MB",
        mime: "application/pdf",
        checksum: "sha256:9f8e7d6c5b4a3928170192837465abcedf1234567890abcdef1234567890abcd",
        version: "v1.0",
        visibility: "Public Approved",
        scanStatus: "Clean",
        downloadCount: 178
      }
    ]
  },
  {
    id: "IAKA-2026-015",
    kode: "IAKA-2026-015",
    judul: "Peruri Code Dynamic Watermark: Proteksi Dokumen Ijazah & Transkrip Digital Kampus",
    tahun: 2026,
    periodeId: "PER-2026",
    periodeNama: "IAKA 2026 (Aktif)",
    tema: "Smart Security & High-Tech",
    kategori: "Inovasi Produk",
    unitPengusul: "Divisi Solusi Digital & IT Enterprise",
    unitPenerap: "Divisi Penjualan Produk Digital",
    inovator: "Tim Security Tech (Luki Perdana, Maya Indah)",
    ringkasan: "Teknologi embedding kode QR steganografi tak kasat mata pada dokumen PDF resmi yang memuat metadata penandatangan kriptografi PERURI.",
    masalah: "Maraknya pemalsuan ijazah digital dan kesulitan verifikasi cepat oleh instansi verifikator.",
    manfaat: "Menyediakan layanan verifikasi seketika lewat scanner smartphone tanpa membuka database sensitif kampus.",
    costBenefit: "Potensi revenue subscription: Rp 2,4 Miliar/tahun dari 50 perguruan tinggi mitra.",
    statusLomba: "Draft",
    statusImplementasi: "Not Started",
    visibility: "Internal Only",
    completeness: 60,
    similarityScore: 14,
    similarityLevel: "Rendah",
    createdAt: "2026-02-05T10:30:00Z",
    submittedAt: null,
    updatedAt: "2026-02-09T11:15:00Z",
    createdBy: "luki.perdana@peruri.co.id",
    tags: ["Watermark", "Steganografi", "Ijazah Digital", "Peruri Code", "Digital Signature"],
    files: [
      {
        id: "F-015-1",
        nama: "Draft_Proposal_Peruri_Watermark.pdf",
        jenis: "Proposal (PDF)",
        ukuran: "1.9 MB",
        mime: "application/pdf",
        checksum: "sha256:abcdef1234567890abcdef1234567890abcdef1234567890abcdef1234567890",
        version: "v1.0",
        visibility: "Internal Only",
        scanStatus: "Clean",
        downloadCount: 1
      }
    ]
  }
];

export const INITIAL_SUBMISSION_EVENTS = [
  {
    id: "EVT-001",
    proposalId: "IAKA-2026-001",
    timestamp: "2026-01-15 08:30",
    statusFrom: "New",
    statusTo: "Draft",
    actor: "Andi Pratama (Inovator)",
    noteUser: "Draft proposal dibuat oleh ketua tim.",
    noteInternal: "Inisialisasi sistem."
  },
  {
    id: "EVT-002",
    proposalId: "IAKA-2026-001",
    timestamp: "2026-01-20 14:15",
    statusFrom: "Draft",
    statusTo: "Submitted",
    actor: "Andi Pratama (Inovator)",
    noteUser: "Proposal dan seluruh dokumen pendukung berhasil disubmit.",
    noteInternal: "Berkas lengkap: Proposal, Makalah, Slide Deck."
  },
  {
    id: "EVT-003",
    proposalId: "IAKA-2026-001",
    timestamp: "2026-01-22 10:00",
    statusFrom: "Submitted",
    statusTo: "Screening / Compliance",
    actor: "Tim Compliance IAKA",
    noteUser: "Proposal sedang dalam tahap screening kelengkapan dan similarity check.",
    noteInternal: "Hasil similarity check 18% (Aman). Format dokumen sesuai panduan."
  },
  {
    id: "EVT-004",
    proposalId: "IAKA-2026-001",
    timestamp: "2026-01-28 16:30",
    statusFrom: "Screening / Compliance",
    statusTo: "Review & Penilaian",
    actor: "Koordinator Lomba",
    noteUser: "Proposal dinyatakan lolos screening dan ditugaskan kepada Dewan Juri.",
    noteInternal: "Ditugaskan ke Juri 1 (Dr. Ir. Hendro) dan Juri 2 (Maya Safitri, M.T.)."
  },
  {
    id: "EVT-005",
    proposalId: "IAKA-2026-001",
    timestamp: "2026-02-01 10:00",
    statusFrom: "Review & Penilaian",
    statusTo: "Finalis",
    actor: "Komite IAKA 2026",
    noteUser: "Selamat! Proposal Anda terpilih sebagai Finalis Top 5 Kategori Inovasi Proses.",
    noteInternal: "Nilai agregat 88.5 / 100. Diundang untuk sesi presentasi final."
  },
  // Events for IAKA-2026-009 (Similarity Alert)
  {
    id: "EVT-009-1",
    proposalId: "IAKA-2026-009",
    timestamp: "2026-02-08 13:45",
    statusFrom: "Draft",
    statusTo: "Submitted",
    actor: "Irfan Hakim (Inovator)",
    noteUser: "Proposal disubmit oleh inovator.",
    noteInternal: "Menunggu screening."
  },
  {
    id: "EVT-009-2",
    proposalId: "IAKA-2026-009",
    timestamp: "2026-02-10 16:00",
    statusFrom: "Submitted",
    statusTo: "Screening / Compliance",
    actor: "Reviewer Compliance",
    noteUser: "Pemberitahuan: Tim Reviewer meminta klarifikasi mengenai perbedaan rancangan LoRaWAN dengan sistem monitoring suhu 2024.",
    noteInternal: "Similarity score 78% terhadap IAKA-2024-031. Flagging diterbitkan."
  }
];

export const INITIAL_EVALUATIONS = {
  rubricCriteria: [
    { id: "C1", nama: "Kebaruan & Orisinalitas (Inovasi)", bobot: 30, deskripsi: "Tingkat kebaruan gagasan, metodologi, dan diferensiasi dibanding solusi eksisting." },
    { id: "C2", nama: "Dampak Finansial & Efisiensi Biaya", bobot: 25, deskripsi: "Realisasi ROI, efisiensi waktu, reduksi waste, dan potensi penghematan tahunan." },
    { id: "C3", nama: "Kesiapan & Kelayakan Implementasi", bobot: 25, deskripsi: "Kematangan rancang bangun, ketersediaan teknologi, mitigasi risiko teknis." },
    { id: "C4", nama: "Potensi Replikasi Lintas Unit", bobot: 20, deskripsi: "Kemudahan adaptasi pada lini produksi/unit kerja lain di lingkungan PERURI." }
  ],
  juryMembers: [
    { id: "J-01", nama: "Dr. Ir. Hendro Wicaksono, M.Eng", unit: "Direktorat Operasi & Produksi", role: "Ketua Juri", active: true, conflict: "None", assignedCount: 4 },
    { id: "J-02", nama: "Maya Safitri, S.T., M.T.", unit: "Divisi Quality Assurance", role: "Anggota Juri", active: true, conflict: "Divisi Produksi Uang RI", assignedCount: 3 },
    { id: "J-03", nama: "Reza Fahlevi, S.Kom, MBA", unit: "Divisi Solusi Digital", role: "Anggota Juri", active: true, conflict: "None", assignedCount: 5 },
    { id: "J-04", nama: "Hj. Ratna Kusumastuti, S.E., M.M.", unit: "Divisi Keuangan & Akuntansi", role: "Anggota Juri", active: true, conflict: "None", assignedCount: 4 }
  ],
  scores: [
    {
      proposalId: "IAKA-2026-001",
      juryId: "J-01",
      scores: { C1: 90, C2: 88, C3: 92, C4: 85 },
      totalWeighted: 89.0,
      comment: "Inovasi Computer Vision sangat matang dan siap ditingkatkan ke skala industri penuh.",
      locked: true,
      updatedAt: "2026-02-02"
    },
    {
      proposalId: "IAKA-2026-001",
      juryId: "J-02",
      scores: { C1: 88, C2: 85, C3: 90, C4: 88 },
      totalWeighted: 87.8,
      comment: "Sangat relevan dengan roadmap modernisasi QA mesin cetak intaglio.",
      locked: true,
      updatedAt: "2026-02-03"
    },
    {
      proposalId: "IAKA-2025-012",
      juryId: "J-01",
      scores: { C1: 95, C2: 92, C3: 90, C4: 90 },
      totalWeighted: 92.0,
      comment: "Fitur keamanan kelas dunia, patut dipatenkan.",
      locked: true,
      updatedAt: "2025-09-15"
    },
    {
      proposalId: "IAKA-2025-028",
      juryId: "J-04",
      scores: { C1: 85, C2: 96, C3: 92, C4: 88 },
      totalWeighted: 90.1,
      comment: "ROI sangat cepat, efisiensi nyata pada biaya pengolahan B3.",
      locked: true,
      updatedAt: "2025-09-18"
    }
  ],
  presentationSchedules: [
    {
      id: "SCH-01",
      proposalId: "IAKA-2026-001",
      judul: "Implementasi Sistem Otomasi Inspeksi Visual Uang Kertas Berbasis AI",
      tim: "Tim Visionary Peruri",
      sesi: "Sesi 1 — Inovasi Proses",
      ruang: "Auditorium Graha Peruri lt. 3 / Zoom Room A",
      waktu: "18 Februari 2026, 09:00 - 10:00 WIB",
      status: "Scheduled"
    },
    {
      id: "SCH-02",
      proposalId: "IAKA-2026-004",
      judul: "Platform Otomasi Meterai Elektronik API Gateway Terpadu",
      tim: "Tim Digital Engine",
      sesi: "Sesi 2 — Bisnis Digital",
      ruang: "Ruang Rapat Eksekutif lt. 4 / Zoom Room B",
      waktu: "18 Februari 2026, 10:30 - 11:30 WIB",
      status: "Scheduled"
    }
  ]
};

export const INITIAL_COMPLIANCE_PAIRS = [
  {
    id: "COMP-001",
    proposalAId: "IAKA-2026-009",
    proposalBId: "IAKA-2024-031",
    score: 78,
    level: "Tinggi",
    matchedKeywords: ["sensor suhu", "monitoring HVAC", "kelembapan", "gedung produksi", "chiller", "RS-485", "LoRaWAN"],
    matchedSections: [
      {
        bagian: "Latar Belakang & Masalah",
        teksA: "Fluktuasi suhu dan kelembapan ruangan sering mengakibatkan register cetak meleset di hall produksi cetak uang Karawang.",
        teksB: "Fluktuasi suhu dan kelembapan di gedung produksi Karawang sering mengakibatkan performa mesin cetak kurang optimal.",
        matchPercent: 82
      },
      {
        bagian: "Metodologi Pemasangan Sensor",
        teksA: "Pemasangan 64 node sensor nirkabel terdistribusi untuk mengontrol HVAC otomatis di ruang cetak.",
        teksB: "Pemasangan sensor kabel RS-485 untuk memonitor suhu chiller dan AHU utama di gedung produksi Karawang.",
        matchPercent: 74
      }
    ],
    status: "Pending Review",
    reviewer: "Dr. Pratomo (Compliance Officer)",
    actionTaken: "Minta Klarifikasi",
    actionDate: "2026-02-10",
    clarificationNote: "Mohon jelaskan diferensiasi arsitektur LoRaWAN dan algoritma kontrol otomatis dibanding sistem monitoring 2024."
  }
];

export const INITIAL_IMPLEMENTATION_PLANS = [
  {
    id: "IMP-001",
    proposalId: "IAKA-2025-028",
    kodeProposal: "IAKA-2025-028",
    judul: "Kaizen Reduksi Limbah Tinta Intaglio melalui Sirkulasi Pemulihan Terkendali",
    unitAsal: "Divisi Produksi Uang RI",
    unitPenerapList: ["Divisi Produksi Uang RI", "Divisi Percetakan Dokumen Sekuriti", "Divisi K3 & Lingkungan Hidup"],
    kategori: "Kaizen",
    phase: "Replicated", // Planned, Pilot, Rollout, Replicated, Closed
    status: "Completed", // Not Started, In Progress, Blocked, Completed
    targetDate: "2025-12-31",
    actualDate: "2025-11-15",
    picAsal: "Eko Prasetyo (Produksi)",
    picPenerap: "Siti Maryam (Dokumen Sekuriti)",
    benefitTahunan: 1200000000, // Rp 1.2 M
    costImplementasi: 45000000, // Rp 45 Jt
    priority: "Tinggi",
    replicationPotential: "Sangat Tinggi (Dapat diterapkan di 4 lini mesin cetak)",
    risiko: "Perlu pembersihan filter sirkulasi berkala tiap 40 jam kerja.",
    evidenceChecklist: [
      { id: "E1", item: "Berita Acara Serah Terima Modifikasi Jalur Tinta", status: "Verified", date: "2025-08-10" },
      { id: "E2", item: "Hasil Uji Mutu Viskositas & Ketebalan Cetak Laboratorium QA", status: "Verified", date: "2025-09-02" },
      { id: "E3", item: "Laporan Reduksi Limbah B3 Triwulan IV dari Tim K3", status: "Verified", date: "2025-11-10" },
      { id: "E4", item: "Sertifikat Replikasi Lintas Divisi Dokumen Sekuriti", status: "Verified", date: "2025-11-15" }
    ]
  },
  {
    id: "IMP-002",
    proposalId: "IAKA-2025-012",
    kodeProposal: "IAKA-2025-012",
    judul: "Smart Micro-Hologram Interlock System untuk Pengamanan Dokumen Sekuriti",
    unitAsal: "Divisi R&D Produk Sekuriti",
    unitPenerapList: ["Divisi Percetakan Dokumen Sekuriti"],
    kategori: "Inovasi Produk",
    phase: "Rollout",
    status: "In Progress",
    targetDate: "2026-06-30",
    actualDate: null,
    picAsal: "Dian Permata (R&D)",
    picPenerap: "Bambang Sudibyo (Produksi Sekuriti)",
    benefitTahunan: 4200000000,
    costImplementasi: 320000000,
    priority: "Tinggi",
    replicationPotential: "Tinggi (Paspor, Sertifikat, Pita Cukai)",
    risiko: "Kesiapan bahan baku foil holografi impor dari supplier.",
    evidenceChecklist: [
      { id: "E1", item: "Proof of Concept & Uji Ketahanan Cuaca Hologram", status: "Verified", date: "2025-10-12" },
      { id: "E2", item: "SOP Cetak Micro-Hologram di Mesin Akiyama", status: "Verified", date: "2025-12-05" },
      { id: "E3", item: "Uji Coba Batch 10.000 Buku Paspor Contoh", status: "In Progress", date: null },
      { id: "E4", item: "Laporan Kepuasan Pengguna Akhir (Imigrasi)", status: "Pending", date: null }
    ]
  },
  {
    id: "IMP-003",
    proposalId: "IAKA-2026-001",
    kodeProposal: "IAKA-2026-001",
    judul: "Implementasi Sistem Otomasi Inspeksi Visual Uang Kertas Berbasis AI",
    unitAsal: "Divisi Produksi Uang RI",
    unitPenerapList: ["Divisi Produksi Uang RI", "Divisi QA"],
    kategori: "Inovasi Proses",
    phase: "Pilot",
    status: "In Progress",
    targetDate: "2026-08-31",
    actualDate: null,
    picAsal: "Andi Pratama",
    picPenerap: "Ir. Gunawan (QA)",
    benefitTahunan: 1850000000,
    costImplementasi: 450000000,
    priority: "Tinggi",
    replicationPotential: "Sedang",
    risiko: "Kalibrasi pencahayaan strobe light kamera berkecepatan tinggi.",
    evidenceChecklist: [
      { id: "E1", item: "Dokumen Arsitektur AI & Model Training Dataset", status: "Verified", date: "2026-01-20" },
      { id: "E2", item: "Pemasangan Rig Kamera & GPU Edge Server di Mesin Sortir 03", status: "Verified", date: "2026-02-04" },
      { id: "E3", item: "Uji Akurasi Pilot 500.000 Bilyet Uang Pecahan 100K", status: "In Progress", date: null },
      { id: "E4", item: "Laporan Evaluasi Kecepatan Sortir & False Detection", status: "Pending", date: null }
    ]
  }
];

export const INITIAL_MASTER_DATA = {
  tema: [
    { id: "TM-01", code: "TEMA-DIG", label: "Digitalisasi & Otomasi", description: "Inovasi berbasis AI, IoT, cloud, automasi robotik, dan transformasi digital proses.", active: true, sortOrder: 1 },
    { id: "TM-02", code: "TEMA-SEC", label: "Smart Security & High-Tech", description: "Fitur sekuriti fisik/digital, anti-counterfeiting, steganografi, dan kriptografi.", active: true, sortOrder: 2 },
    { id: "TM-03", code: "TEMA-GRN", label: "Efisiensi Biaya & Green Industry", description: "Reduksi limbah B3, efisiensi energi, optimasi bahan baku, dan ESG.", active: true, sortOrder: 3 },
    { id: "TM-04", code: "TEMA-SRV", label: "Service Excellence & Customer Delight", description: "Peningkatan kualitas layanan pelanggan internal dan eksternal.", active: true, sortOrder: 4 }
  ],
  kategori: [
    { id: "CAT-01", code: "KAT-INP", label: "Inovasi Produk", description: "Pengembangan produk sekuriti fisik maupun produk digital baru.", active: true, sortOrder: 1 },
    { id: "CAT-02", code: "KAT-INPR", label: "Inovasi Proses", description: "Pembaruan metodologi, alur kerja, dan mesin produksi.", active: true, sortOrder: 2 },
    { id: "CAT-03", code: "KAT-KAI", label: "Kaizen", description: "Perbaikan berkelanjutan skala cepat dan terukur di area kerja.", active: true, sortOrder: 3 },
    { id: "CAT-04", code: "KAT-BDIG", label: "Inovasi Bisnis Digital", description: "Model bisnis dan layanan digital enterprise PERURI.", active: true, sortOrder: 4 }
  ],
  unitKerja: [
    { id: "UNT-01", code: "DIV-PROD-UANG", label: "Divisi Produksi Uang RI", description: "Pabrik cetak uang kertas & logam Karawang", active: true, sortOrder: 1 },
    { id: "UNT-02", code: "DIV-PROD-SEK", label: "Divisi Percetakan Dokumen Sekuriti", description: "Pabrik cetak paspor, pita cukai, materai & sertifikat", active: true, sortOrder: 2 },
    { id: "UNT-03", code: "DIV-DIGITAL", label: "Divisi Solusi Digital & IT Enterprise", description: "Pengembangan produk Peruri Sign, Code, Trust, Stamp", active: true, sortOrder: 3 },
    { id: "UNT-04", code: "DIV-RND", label: "Divisi Riset & Pengembangan Produk Sekuriti", description: "Laboratorium R&D bahan kimia sekuriti & optik", active: true, sortOrder: 4 },
    { id: "UNT-05", code: "DIV-QA", label: "Divisi Quality Assurance", description: "Pengawasan mutu produk dan sertifikasi standar", active: true, sortOrder: 5 },
    { id: "UNT-06", code: "DIV-TEKNIK", label: "Divisi Teknik & Pemeliharaan", description: "Maintenance mesin cetak dan utilitas pabrik", active: true, sortOrder: 6 },
    { id: "UNT-07", code: "DIV-K3LH", label: "Divisi K3 & Lingkungan Hidup", description: "Pengelolaan keselamatan kerja dan pengolahan limbah", active: true, sortOrder: 7 },
    { id: "UNT-08", code: "DIV-KEUANGAN", label: "Divisi Keuangan & Akuntansi", description: "Manajemen keuangan dan evaluasi anggaran", active: true, sortOrder: 8 }
  ],
  statusLomba: [
    { id: "ST-01", code: "DRAFT", label: "Draft", description: "Proposal belum disubmit oleh inovator", active: true, sortOrder: 1 },
    { id: "ST-02", code: "SUBMITTED", label: "Submitted", description: "Proposal telah disubmit dan menunggu antrean", active: true, sortOrder: 2 },
    { id: "ST-03", code: "SCREENING", label: "Screening / Compliance", description: "Pemeriksaan kelengkapan berkas & kemiripan", active: true, sortOrder: 3 },
    { id: "ST-04", code: "REVIEW", label: "Review & Penilaian", description: "Penilaian mandiri oleh Dewan Juri", active: true, sortOrder: 4 },
    { id: "ST-05", code: "FINALIS", label: "Finalis", description: "Lolos ke babak presentasi final", active: true, sortOrder: 5 },
    { id: "ST-06", code: "WINNER_GOLD", label: "Pemenang (Gold)", description: "Pemenang Juara 1 Kategori", active: true, sortOrder: 6 },
    { id: "ST-07", code: "WINNER_SILVER", label: "Pemenang (Silver)", description: "Pemenang Juara 2 Kategori", active: true, sortOrder: 7 },
    { id: "ST-08", code: "WINNER_BRONZE", label: "Pemenang (Bronze)", description: "Pemenang Juara 3 Kategori", active: true, sortOrder: 8 },
    { id: "ST-09", code: "REJECTED", label: "Tidak Lolos", description: "Proposal tidak memenuhi kriteria kelolosan", active: true, sortOrder: 9 }
  ],
  statusImplementasi: [
    { id: "SIMP-01", code: "PLANNED", label: "Planned", description: "Penyusunan rencana kerja & alokasi anggaran", active: true, sortOrder: 1 },
    { id: "SIMP-02", code: "PILOT", label: "Pilot", description: "Uji coba skala terbatas di lini percontohan", active: true, sortOrder: 2 },
    { id: "SIMP-03", code: "ROLLOUT", label: "Rollout", description: "Penerapan penuh pada unit kerja asal", active: true, sortOrder: 3 },
    { id: "SIMP-04", code: "REPLICATED", label: "Replicated", description: "Telah diadopsi oleh unit kerja lain", active: true, sortOrder: 4 },
    { id: "SIMP-05", code: "CLOSED", label: "Closed / Selesai", description: "Target implementasi tercapai penuh dan terbukti", active: true, sortOrder: 5 }
  ],
  rolePenilai: [
    { id: "RP-01", code: "JURY_LEAD", label: "Ketua Dewan Juri", description: "Memimpin sidang pleno penetapan pemenang", active: true, sortOrder: 1 },
    { id: "RP-02", code: "JURY_MEMBER", label: "Anggota Juri", description: "Menilai substansi inovasi dan presentasi", active: true, sortOrder: 2 },
    { id: "RP-03", code: "COMPLIANCE_OFFICER", label: "Reviewer Compliance", description: "Memeriksa kelayakan dan similarity dokumen", active: true, sortOrder: 3 }
  ],
  templateDokumen: [
    { id: "TD-01", code: "TMP-PROP", label: "Template Proposal Resmi IAKA 2026.docx", description: "Format baku proposal inovasi & kaizen", active: true, sortOrder: 1 },
    { id: "TD-02", code: "TMP-SLIDE", label: "Template Slide Presentasi Final IAKA.pptx", description: "Format slide presentasi juri 15 menit", active: true, sortOrder: 2 },
    { id: "TD-03", code: "TMP-BA", label: "Template Berita Acara Replikasi Inovasi.docx", description: "Formulir resmi adopsi inovasi lintas unit", active: true, sortOrder: 3 }
  ],
  periodeLomba: [
    { id: "PER-2026", code: "IAKA-2026", label: "IAKA Periode 2026 (Aktif)", description: "Tahun Berjalan 2026", active: true, sortOrder: 1, locked: false },
    { id: "PER-2025", code: "IAKA-2025", label: "IAKA Periode 2025 (Selesai)", description: "Arsip 2025", active: false, sortOrder: 2, locked: true },
    { id: "PER-2024", code: "IAKA-2024", label: "IAKA Periode 2024 (Selesai)", description: "Arsip 2024", active: false, sortOrder: 3, locked: true }
  ]
};

export const INITIAL_ARCHIVES = [
  {
    id: "ARC-001",
    kode: "DOC-2026-001-A",
    judul: "Makalah Final AI Inspeksi Visual Uang Kertas 2026",
    jenis: "Makalah (PDF)",
    tahun: 2026,
    unit: "Divisi Produksi Uang RI",
    uploader: "Andi Pratama",
    uploadDate: "2026-01-20",
    version: "v2.0",
    size: "4.8 MB",
    checksum: "sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855",
    status: "Active",
    folder: "Makalah (PDF)"
  },
  {
    id: "ARC-002",
    kode: "DOC-2026-001-B",
    judul: "Slide Presentasi AI Inspeksi Visual Uang Kertas 2026",
    jenis: "Slide Deck (PPTX)",
    tahun: 2026,
    unit: "Divisi Produksi Uang RI",
    uploader: "Andi Pratama",
    uploadDate: "2026-01-20",
    version: "v1.0",
    size: "12.4 MB",
    checksum: "sha256:8f434346648f6b96df89dda901c5176b10a6d83961dd3c1ac88b59b2dc327aa4",
    status: "Active",
    folder: "Slide Deck (PPTX)"
  },
  {
    id: "ARC-003",
    kode: "DOC-2025-012-A",
    judul: "Makalah Smart Micro-Hologram Interlock System 2025",
    jenis: "Dokumen Final",
    tahun: 2025,
    unit: "Divisi Riset & Pengembangan",
    uploader: "Dian Permata",
    uploadDate: "2025-02-28",
    version: "v2.0",
    size: "6.1 MB",
    checksum: "sha256:4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a",
    status: "Active",
    folder: "Dokumen Final"
  },
  {
    id: "ARC-004",
    kode: "DOC-2025-028-A",
    judul: "Laporan Kaizen Ink Recovery Loop 2025",
    jenis: "Dokumen Final",
    tahun: 2025,
    unit: "Divisi Produksi Uang RI",
    uploader: "Eko Prasetyo",
    uploadDate: "2025-03-15",
    version: "v1.0",
    size: "3.9 MB",
    checksum: "sha256:ef2d127de37b942baad06145e54b0c619a1f22327b2ebbcfbec78f5564afe39d",
    status: "Active",
    folder: "Dokumen Final"
  },
  {
    id: "ARC-005",
    kode: "DOC-2024-031-OLD",
    judul: "Draft Awal Sistem Sensor HVAC 2024 (Arsip Lama)",
    jenis: "Proposal (PDF)",
    tahun: 2024,
    unit: "Divisi Fasilitas & Umum",
    uploader: "Bambang Susilo",
    uploadDate: "2024-02-10",
    version: "v1.0",
    size: "2.8 MB",
    checksum: "sha256:9f8e7d6c5b4a3928170192837465abcedf1234567890abcdef1234567890abcd",
    status: "Recycle Bin",
    folder: "Recycle Bin / Terarsip"
  }
];

export const INITIAL_AUDIT_LOGS = [
  {
    id: "AUD-101",
    timestamp: "2026-02-10 16:00:12",
    actor: "dr.pratomo@peruri.co.id",
    role: "Reviewer Compliance",
    module: "Compliance & Similarity",
    action: "FLAG_SIMILARITY",
    entity: "Proposal",
    entityId: "IAKA-2026-009",
    ipAddress: "10.20.14.88 (Intranet Karawang)",
    beforeJson: '{"status": "Submitted", "compliance": "None"}',
    afterJson: '{"status": "Screening", "compliance": "Flagged", "similarityScore": 78}'
  },
  {
    id: "AUD-102",
    timestamp: "2026-02-08 13:45:00",
    actor: "irfan.hakim@peruri.co.id",
    role: "Inovator",
    module: "Submit Proposal",
    action: "SUBMIT_PROPOSAL",
    entity: "Proposal",
    entityId: "IAKA-2026-009",
    ipAddress: "10.20.12.102 (Intranet Jakarta)",
    beforeJson: '{"status": "Draft"}',
    afterJson: '{"status": "Submitted", "completeness": 100}'
  },
  {
    id: "AUD-103",
    timestamp: "2026-02-01 10:00:00",
    actor: "admin.iaka@peruri.co.id",
    role: "Admin IAKA",
    module: "Penilaian & Pemenang",
    action: "UPDATE_STATUS_FINALIS",
    entity: "Proposal",
    entityId: "IAKA-2026-001",
    ipAddress: "10.20.10.15 (Server Admin)",
    beforeJson: '{"status": "Review"}',
    afterJson: '{"status": "Finalis", "score": 88.5}'
  }
];

export const INITIAL_SETTINGS = {
  // Section 1: Umum
  systemName: "IAKA HUB 360° — Repositori Inovasi & Kaizen PERURI",
  language: "Bahasa Indonesia",
  timezone: "Asia/Jakarta (UTC+07:00)",
  dateFormat: "DD/MM/YYYY HH:mm",
  enableMultiUnit: true,
  enableMultiStageScoring: true,
  enableSimilarityCheck: true,

  // Section 2: Workflow Lomba
  defaultStage: "Screening / Compliance",
  requireFinalApproval: true,
  stages: [
    { id: "S1", name: "Pengajuan & Draft", active: true },
    { id: "S2", name: "Screening Kelengkapan & Similarity", active: true },
    { id: "S3", name: "Review & Penilaian Dewan Juri", active: true },
    { id: "S4", name: "Presentasi Finalis Top 5", active: true },
    { id: "S5", name: "Sidang Pleno & Penetapan Pemenang", active: true },
    { id: "S6", name: "Monitoring Implementasi & Replikasi", active: true }
  ],

  // Section 3: Notifikasi
  notifyNewProposal: { inApp: true, email: true },
  notifyFeedback: { inApp: true, email: true },
  notifyScoreUpdate: { inApp: true, email: false },
  notifyWinnerAnnounce: { inApp: true, email: true },
  notifySimilarityAlert: { inApp: true, email: true },
  notifySyncBackup: { inApp: true, email: false },

  // Section 4: Hak Akses & RBAC
  users: [
    { id: "U1", name: "Admin IAKA Pusat", email: "admin.iaka@peruri.co.id", role: "Admin / Koordinator", unit: "Sekretariat Perusahaan", status: "Aktif" },
    { id: "U2", name: "Andi Pratama", email: "andi.pratama@peruri.co.id", role: "Inovator / Peserta", unit: "Divisi Produksi Uang RI", status: "Aktif" },
    { id: "U3", name: "Dr. Ir. Hendro Wicaksono", email: "hendro.w@peruri.co.id", role: "Dewan Juri", unit: "Direktorat Operasi", status: "Aktif" },
    { id: "U4", name: "Dr. Pratomo (Compliance)", email: "pratomo.comp@peruri.co.id", role: "Reviewer Compliance", unit: "Divisi Pengawasan Internal", status: "Aktif" },
    { id: "U5", name: "Super Administrator", email: "sysadmin@peruri.co.id", role: "Super Admin", unit: "Divisi IT Enterprise", status: "Aktif" }
  ],

  // Section 5: Email Reminder
  reminderActive: true,
  reminderTime: "09:00 WIB",
  reminderDays: ["Senin", "Kamis"],
  reminderTopic: "Pemberitahuan Batas Akhir Submit Makalah Final IAKA 2026",
  reminderTemplate: "Yth. Rekan Inovator PERURI {{nama_inovator}},\n\nKami mengingatkan bahwa batas waktu pengunggahan Makalah Final dan Slide Presentasi untuk proposal {{nomor_proposal}} - {{judul_proposal}} akan ditutup pada {{deadline}}.\n\nSalam,\nSekretariat IAKA HUB 360° PERURI",

  // Section 6: Branding
  logoUrl: "/logo-peruri.png",
  brandNavy: "#0A192F",
  brandBlue: "#0052CC",
  brandViolet: "#6C5CE7",
  brandMagenta: "#E84393",

  // Section 7: Tanggal Periode
  activeYear: 2026,
  periodStartDate: "2026-01-05",
  periodEndDate: "2026-11-30",
  submissionDeadline: "2026-02-28",
  reviewDeadline: "2026-04-15",
  lockPastPeriods: true,

  // Section 8: Template Approval
  approvalTemplates: [
    {
      id: "TPL-01",
      nama: "Approval Lolos Screening & Similarity",
      deskripsi: "Template surat lolos tahap awal untuk peserta",
      content: "Berdasarkan hasil pemeriksaan kelengkapan berkas dan kepatuhan orisinalitas, proposal {{nomor_proposal}} dengan judul '{{judul}}' dari unit {{unit}} dinyatakan LOLOS SCREENING dan berhak melanjutkan ke tahap Penilaian Dewan Juri."
    },
    {
      id: "TPL-02",
      nama: "Penetapan Pemenang Resmi IAKA",
      deskripsi: "Template SK Penetapan Pemenang",
      content: "Dewan Juri IAKA PERURI dengan ini menetapkan proposal {{nomor_proposal}} - '{{judul}}' karya tim {{tim_inovator}} sebagai PEMENANG KATEGORI {{kategori}} peringkat {{peringkat}}."
    }
  ]
};

export const INITIAL_NOTIFICATIONS = [
  {
    id: "NOTIF-1",
    title: "Pemberitahuan Screening Similarity",
    message: "Proposal IAKA-2026-009 memiliki kesamaan 78% dengan arsip 2024. Mohon berikan klarifikasi.",
    time: "2 jam yang lalu",
    read: false,
    type: "warning",
    targetRole: ["innovator", "reviewer", "admin"],
    linkPage: "monitoring"
  },
  {
    id: "NOTIF-2",
    title: "Finalis Top 5 Diumumkan!",
    message: "Proposal AI Inspeksi Visual Uang Kertas terpilih sebagai Finalis Kategori Inovasi Proses.",
    time: "1 hari yang lalu",
    read: false,
    type: "success",
    targetRole: ["all"],
    linkPage: "evaluations"
  },
  {
    id: "NOTIF-3",
    title: "Backup Sistem Otomatis Berhasil",
    message: "Backup penuh database repository selesai (Ukuran: 84.2 MB, SHA-256 Valid).",
    time: "3 hari yang lalu",
    read: true,
    type: "info",
    targetRole: ["admin", "superadmin"],
    linkPage: "master-data"
  }
];
