import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Modal } from '../../components/common/Modal';
import { ProtectedDocumentViewer } from '../../components/common/ProtectedDocumentViewer';
import {
  Search,
  Filter,
  FileText,
  Award,
  Layers,
  CheckCircle2,
  HelpCircle,
  Sparkles,
  ChevronDown,
  ChevronUp,
  ShieldCheck,
  Calendar,
  Building2,
  Tag,
  Grid,
  List,
  Eye,
  Lock,
  Folder,
  SlidersHorizontal,
  RotateCcw,
  Star,
  Presentation,
  FileSpreadsheet,
  Users,
  Info,
  Trophy,
  Medal,
  ShieldAlert
} from 'lucide-react';

export const PublicDashboard = () => {
  const { proposals, logAudit, showToast } = useApp();

  // Filter Form Draft States (Only committed when user clicks 'Cari' or 'Reset')
  const [draftSearchQuery, setDraftSearchQuery] = useState('');
  const [draftYear, setDraftYear] = useState('ALL');
  const [draftTema, setDraftTema] = useState('ALL');
  const [draftUnit, setDraftUnit] = useState('ALL');
  const [draftStatus, setDraftStatus] = useState('ALL');
  const [draftSortBy, setDraftSortBy] = useState('latest');

  // Applied Filter States
  const [appliedFilters, setAppliedFilters] = useState({
    searchQuery: '',
    selectedYear: 'ALL',
    selectedTema: 'ALL',
    selectedUnit: 'ALL',
    selectedStatus: 'ALL',
    sortBy: 'latest'
  });

  // Pagination State for Public Catalog (1 ... 10 pagination)
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;

  const [selectedProposal, setSelectedProposal] = useState(null);

  // Protected Document Viewer Modal State (Anti-Screenshot & No Download)
  const [previewProposal, setPreviewProposal] = useState(null);
  const [previewFile, setPreviewFile] = useState(null);

  // FAQ Accordion State (Index of open FAQ, default open first)
  const [openFaqIndex, setOpenFaqIndex] = useState(0);

  // Filter public-approved proposals only
  const publicProposals = useMemo(() => {
    return proposals.filter(p => p.visibility === 'Public Approved' || !p.visibility);
  }, [proposals]);

  // 5 KPI Statistics (Tanpa Dokumen Unduh)
  const totalPublicProposals = 1248;
  const totalYears = 12;
  const totalThemes = 9;
  const totalWinners = 186;
  const totalImplemented = 412;

  // Filter Options derived from Master Data
  const years = ['ALL', '2026', '2025', '2024', '2023', '2022', '2021'];
  const themes = [
    'ALL',
    'Produksi',
    'Utilities',
    'Logistik',
    'R&D',
    'Support',
    'Digitalisasi & Otomasi',
    'Efisiensi Biaya & Green Industry',
    'Smart Security & High-Tech'
  ];
  const units = [
    'ALL',
    'Divisi Produksi Kertas',
    'Divisi Umum & Fasilitas',
    'Divisi Logistik',
    'Divisi Litbang & Inovasi',
    'Divisi Sumber Daya Manusia',
    'Divisi Produksi Uang RI',
    'Divisi Solusi Digital & IT Enterprise',
    'Divisi Riset & Pengembangan Produk Sekuriti'
  ];

  // Filtered dataset based on appliedFilters
  const filteredProposals = useMemo(() => {
    return publicProposals.filter(p => {
      const q = appliedFilters.searchQuery.toLowerCase();
      const matchSearch =
        !appliedFilters.searchQuery ||
        p.judul.toLowerCase().includes(q) ||
        p.inovator.toLowerCase().includes(q) ||
        p.unitPengusul.toLowerCase().includes(q) ||
        (p.ringkasan && p.ringkasan.toLowerCase().includes(q)) ||
        (p.tags && p.tags.some(t => t.toLowerCase().includes(q)));

      const matchYear = appliedFilters.selectedYear === 'ALL' || String(p.tahun) === appliedFilters.selectedYear;
      const matchTema = appliedFilters.selectedTema === 'ALL' || p.tema === appliedFilters.selectedTema || p.kategori === appliedFilters.selectedTema;
      const matchUnit = appliedFilters.selectedUnit === 'ALL' || p.unitPengusul === appliedFilters.selectedUnit;

      const matchStatus =
        appliedFilters.selectedStatus === 'ALL' ||
        (appliedFilters.selectedStatus === 'Pemenang' && (p.statusLomba.toLowerCase().includes('pemenang') || p.statusLomba.toLowerCase().includes('gold') || p.statusLomba.toLowerCase().includes('silver'))) ||
        (appliedFilters.selectedStatus === 'Implemented' && (p.statusImplementasi === 'Implemented' || p.statusImplementasi === 'Rollout' || p.statusImplementasi === 'Replicated')) ||
        (appliedFilters.selectedStatus === 'Finalis' && p.statusLomba.toLowerCase().includes('finalis'));

      return matchSearch && matchYear && matchTema && matchUnit && matchStatus;
    }).sort((a, b) => {
      if (appliedFilters.sortBy === 'latest') return b.tahun - a.tahun;
      if (appliedFilters.sortBy === 'oldest') return a.tahun - b.tahun;
      return a.judul.localeCompare(b.judul);
    });
  }, [publicProposals, appliedFilters]);

  // Paginated dataset
  const totalPages = Math.max(1, Math.ceil(filteredProposals.length / itemsPerPage));
  const paginatedProposals = useMemo(() => {
    const startIndex = (currentPage - 1) * itemsPerPage;
    return filteredProposals.slice(startIndex, startIndex + itemsPerPage);
  }, [filteredProposals, currentPage, itemsPerPage]);

  // 3 Top Juara Utama + 3 Top Juara Harapan Penilaian Dosen & Juri Tahun Terkini (2026)
  const topWinnersAndHonorable = [
    {
      id: "IAKA-2026-001",
      rankNumber: 1,
      rankTitle: "Juara 1 (Gold)",
      rankCategory: "gold",
      badgeColor: "#B45309",
      badgeBg: "#FEF3C7",
      borderColor: "#FCD34D",
      judul: "Implementasi Sistem Otomasi Inspeksi Visual Uang Kertas Berbasis AI",
      unitPengusul: "Divisi Produksi Uang RI",
      inovator: "Tim Visionary Peruri (Andi Pratama)",
      tahun: 2026
    },
    {
      id: "IAKA-2026-004",
      rankNumber: 2,
      rankTitle: "Juara 2 (Silver)",
      rankCategory: "silver",
      badgeColor: "#475569",
      badgeBg: "#F1F5F9",
      borderColor: "#CBD5E1",
      judul: "Platform Otomasi Meterai Elektronik API Gateway Terpadu",
      unitPengusul: "Divisi Solusi Digital & IT Enterprise",
      inovator: "Tim Digital Engine (Reza Fahlevi)",
      tahun: 2026
    },
    {
      id: "IAKA-2026-015",
      rankNumber: 3,
      rankTitle: "Juara 3 (Bronze)",
      rankCategory: "bronze",
      badgeColor: "#C2410C",
      badgeBg: "#FFEDD5",
      borderColor: "#FDBA74",
      judul: "Dynamic Steganography Watermark untuk Pengamanan Dokumen Sekuriti",
      unitPengusul: "Divisi Riset & Pengembangan Produk Sekuriti",
      inovator: "Tim Security Tech (Dian Permata)",
      tahun: 2026
    },
    {
      id: "IAKA-2026-009",
      rankNumber: 4,
      rankTitle: "Harapan 1 (UI)",
      rankCategory: "honorable",
      badgeColor: "#059669",
      badgeBg: "#D1FAE5",
      borderColor: "#A7F3D0",
      judul: "Sistem Monitoring Suhu & Kelembapan Hall Produksi LoRaWAN",
      unitPengusul: "Divisi Umum & Fasilitas",
      inovator: "Tim IoT Facility (Dr. Eng. Ratna - UI)",
      tahun: 2026
    },
    {
      id: "IAKA-2026-018",
      rankNumber: 5,
      rankTitle: "Harapan 2 (ITB)",
      rankCategory: "honorable",
      badgeColor: "#0284C7",
      badgeBg: "#E0F2FE",
      borderColor: "#BAE6FD",
      judul: "Quantum Resistant Digital Signature untuk Sertifikat Tanah Elektronik",
      unitPengusul: "Divisi Solusi Digital",
      inovator: "Tim Quantum Sign (Prof. Satria - ITB)",
      tahun: 2026
    },
    {
      id: "IAKA-2026-022",
      rankNumber: 6,
      rankTitle: "Harapan 3 (Juri)",
      rankCategory: "honorable",
      badgeColor: "#7C3AED",
      badgeBg: "#F5F3FF",
      borderColor: "#DDD6FE",
      judul: "Otomasi Inspeksi Multi-Band UV-IR Paspor Elektronik",
      unitPengusul: "Divisi Produksi Dokumen Sekuriti",
      inovator: "Tim Precision Passport (Dewan Juri)",
      tahun: 2026
    }
  ];

  // FAQ List Data for Vertical Accordion
  const faqList = [
    {
      id: 1,
      question: "Apakah seluruh karyawan PERURI dapat mengakses dan membaca proposal di portal ini tanpa login?",
      answer: "Ya. Halaman Repositori Publik IAKA HUB 360° dapat diakses secara langsung oleh seluruh insan PERURI tanpa perlu login untuk tujuan benchmarking ide dan pembelajaran inovasi."
    },
    {
      id: 2,
      question: "Mengapa dokumen naskah hanya dapat dibaca melalui Pratinjau Terproteksi (Viewer) dan tidak dapat diunduh?",
      answer: "Untuk menjaga kerahasiaan kekayaan intelektual (HAKI) dan kepatuhan standar keamanan data PERURI, dokumen ditampilkan melalui viewer terproteksi anti-screenshot dan fitur unduh dinonaktifkan."
    },
    {
      id: 3,
      question: "Bagaimana tata cara mengajukan ide atau proposal inovasi baru?",
      answer: "Untuk mengajukan proposal inovasi pada periode lomba aktif, klik tombol 'Login Karyawan' di pojok kanan atas, masuk dengan akun internal Anda, lalu buka modul 'Submit Proposal'."
    },
    {
      id: 4,
      question: "Apa saja kriteria proposal yang ditampilkan pada halaman Repositori Publik ini?",
      answer: "Hanya proposal yang telah melewati tahap kurasi, penilaian dewan juri, dan berstatus 'Public Approved' (seperti karya pemenang, finalis, dan karya terimplementasi) yang ditampilkan pada katalog publik ini."
    }
  ];

  const handleApplyFilter = () => {
    setCurrentPage(1);
    setAppliedFilters({
      searchQuery: draftSearchQuery,
      selectedYear: draftYear,
      selectedTema: draftTema,
      selectedUnit: draftUnit,
      selectedStatus: draftStatus,
      sortBy: draftSortBy
    });
    showToast('Filter repositori berhasil diterapkan', 'success', 'Katalog Diperbarui');
  };

  const handleResetFilter = () => {
    setCurrentPage(1);
    setDraftSearchQuery('');
    setDraftYear('ALL');
    setDraftTema('ALL');
    setDraftUnit('ALL');
    setDraftStatus('ALL');
    setDraftSortBy('latest');
    setAppliedFilters({
      searchQuery: '',
      selectedYear: 'ALL',
      selectedTema: 'ALL',
      selectedUnit: 'ALL',
      selectedStatus: 'ALL',
      sortBy: 'latest'
    });
    showToast('Filter berhasil direset', 'info', 'Menampilkan Semua Data');
  };

  // Open Secure Protected Viewer (Anti-Screenshot & No Download)
  const handleOpenSecurePreview = (proposal, file = null) => {
    const selectedFile = file || proposal.files?.[0] || { nama: `${proposal.kode}_Makalah.pdf`, jenis: 'Makalah' };
    setPreviewProposal(proposal);
    setPreviewFile(selectedFile);
    logAudit('VIEW_PROTECTED_DOCUMENT', 'Public Dashboard', 'File', selectedFile?.id || proposal.id, {}, { proposalId: proposal.id, title: proposal.judul });
    showToast(`Membuka Pratinjau Terproteksi: ${proposal.judul.substring(0, 45)}...`, 'info', 'Anti-Screenshot Aktif');
  };

  // Helper for Category Badge Styling
  const getCategoryBadge = (kategori) => {
    const k = (kategori || '').toLowerCase();
    if (k.includes('produksi')) return { bg: '#EFF6FF', text: '#2563EB', border: '#BFDBFE' };
    if (k.includes('utilities')) return { bg: '#F5F3FF', text: '#7C3AED', border: '#DDD6FE' };
    if (k.includes('logistik')) return { bg: '#EEF2FF', text: '#4F46E5', border: '#C7D2FE' };
    if (k.includes('r&d') || k.includes('riset')) return { bg: '#FDF2F8', text: '#DB2777', border: '#FBCFE8' };
    if (k.includes('support') || k.includes('sdm')) return { bg: '#ECFEFF', text: '#0891B2', border: '#A5F3FC' };
    return { bg: '#F1F5F9', text: '#475569', border: '#E2E8F0' };
  };

  // Helper for Status Badge Styling
  const getStatusBadgeStyle = (statusLomba, statusImplementasi) => {
    const s = (statusLomba || '').toLowerCase();
    const imp = (statusImplementasi || '').toLowerCase();

    if (s.includes('pemenang') || s.includes('gold') || s.includes('silver')) {
      return { bg: '#FCE7F3', text: '#BE185D', label: 'Pemenang' };
    }
    if (imp.includes('implemented') || imp.includes('replicated') || imp.includes('rollout') || imp.includes('completed')) {
      return { bg: '#DCFCE7', text: '#15803D', label: 'Implemented' };
    }
    return { bg: '#E0F2FE', text: '#0369A1', label: 'Finalis' };
  };

  // Helper for Content Type Icon & Label
  const getContentTypeInfo = (proposal) => {
    const firstFile = proposal.files?.[0];
    const name = (firstFile?.nama || '').toLowerCase();
    const type = (firstFile?.jenis || '').toLowerCase();

    if (name.endsWith('.pptx') || type.includes('slide')) {
      return { label: 'Slide Deck', ext: 'pptx', icon: Presentation, color: '#EA580C', bg: '#FFEDD5' };
    }
    if (name.includes('proposal') || type.includes('proposal')) {
      return { label: 'Proposal', ext: 'pdf', icon: FileText, color: '#7C3AED', bg: '#F5F3FF' };
    }
    return { label: 'Makalah', ext: 'pdf', icon: FileText, color: '#0284C7', bg: '#E0F2FE' };
  };

  return (
    <div className="page-wrapper" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>

      {/* Header Title & Subtitle */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <h1 style={{
            fontSize: '1.85rem',
            fontWeight: 800,
            color: '#0F172A',
            letterSpacing: '-0.02em',
            lineHeight: 1.25,
            marginBottom: '0.35rem'
          }}>
            IAKA HUB 360° — Repositori Inovasi & Kaizen PERURI
          </h1>
          <p style={{
            fontSize: '0.9375rem',
            color: '#64748B',
            fontWeight: 500,
            maxWidth: '850px',
            lineHeight: 1.5
          }}>
            Pusat pengetahuan terpadu seluruh proposal inovasi, karya kaizen, pemenang kompetisi, dan inovasi terimplementasi di lingkungan Perum Percetakan Uang Republik Indonesia.
          </p>
        </div>
      </div>

      {/* 5 Statistik KPI Cards (Tanpa Dokumen Unduh) */}
      <section className="stat-kpi-grid">
        {/* Stat 1: Total Proposal Public */}
        <div className="card" style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 'var(--radius-md)',
          padding: '1.15rem',
          border: '1px solid #E2E8F0',
          display: 'flex',
          alignItems: 'center',
          gap: '0.85rem'
        }}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '10px',
            backgroundColor: '#0052CC',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            flexShrink: 0
          }}>
            <Folder size={22} fill="#FFFFFF" />
          </div>
          <div>
            <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0F172A', lineHeight: 1.1 }}>
              {totalPublicProposals.toLocaleString('id-ID')}
            </div>
            <div style={{ fontSize: '0.78125rem', color: '#64748B', fontWeight: 600, marginTop: '0.2rem' }}>
              Proposal Tersedia
            </div>
          </div>
        </div>

        {/* Stat 2: Total Tahun Arsip */}
        <div className="card" style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 'var(--radius-md)',
          padding: '1.15rem',
          border: '1px solid #E2E8F0',
          display: 'flex',
          alignItems: 'center',
          gap: '0.85rem'
        }}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '10px',
            backgroundColor: '#8B5CF6',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            flexShrink: 0
          }}>
            <Calendar size={22} />
          </div>
          <div>
            <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0F172A', lineHeight: 1.1 }}>
              {totalYears} Tahun
            </div>
            <div style={{ fontSize: '0.78125rem', color: '#64748B', fontWeight: 600, marginTop: '0.2rem' }}>
              Rentang Arsip
            </div>
          </div>
        </div>

        {/* Stat 3: Total Kategori & Tema */}
        <div className="card" style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 'var(--radius-md)',
          padding: '1.15rem',
          border: '1px solid #E2E8F0',
          display: 'flex',
          alignItems: 'center',
          gap: '0.85rem'
        }}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '10px',
            backgroundColor: '#0284C7',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            flexShrink: 0
          }}>
            <Layers size={22} />
          </div>
          <div>
            <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0F172A', lineHeight: 1.1 }}>
              {totalThemes} Tema
            </div>
            <div style={{ fontSize: '0.78125rem', color: '#64748B', fontWeight: 600, marginTop: '0.2rem' }}>
              Kategori Inovasi
            </div>
          </div>
        </div>

        {/* Stat 4: Proposal Pemenang */}
        <div className="card" style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 'var(--radius-md)',
          padding: '1.15rem',
          border: '1px solid #E2E8F0',
          display: 'flex',
          alignItems: 'center',
          gap: '0.85rem'
        }}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '10px',
            backgroundColor: '#E11D48',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            flexShrink: 0
          }}>
            <Award size={22} />
          </div>
          <div>
            <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0F172A', lineHeight: 1.1 }}>
              {totalWinners}
            </div>
            <div style={{ fontSize: '0.78125rem', color: '#64748B', fontWeight: 600, marginTop: '0.2rem' }}>
              Karya Pemenang
            </div>
          </div>
        </div>

        {/* Stat 5: Proposal Implemented */}
        <div className="card" style={{
          backgroundColor: '#FFFFFF',
          borderRadius: 'var(--radius-md)',
          padding: '1.15rem',
          border: '1px solid #E2E8F0',
          display: 'flex',
          alignItems: 'center',
          gap: '0.85rem'
        }}>
          <div style={{
            width: '44px',
            height: '44px',
            borderRadius: '10px',
            backgroundColor: '#059669',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            color: '#FFFFFF',
            flexShrink: 0
          }}>
            <CheckCircle2 size={22} />
          </div>
          <div>
            <div style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0F172A', lineHeight: 1.1 }}>
              {totalImplemented}
            </div>
            <div style={{ fontSize: '0.78125rem', color: '#64748B', fontWeight: 600, marginTop: '0.2rem' }}>
              Tereplikasi di Unit
            </div>
          </div>
        </div>
      </section>

      {/* Filter Repositori */}
      <section style={{
        backgroundColor: '#FFFFFF',
        borderRadius: 'var(--radius-md)',
        padding: '1.25rem 1.5rem',
        border: '1px solid #E2E8F0',
        boxShadow: '0 1px 3px rgba(0,0,0,0.04)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <SlidersHorizontal size={18} color="#0052CC" />
            <h3 style={{ fontSize: '0.9375rem', fontWeight: 700, color: '#0F172A', margin: 0 }}>
              Pencarian & Filter Repositori IAKA
            </h3>
          </div>
          <span style={{ fontSize: '0.78125rem', color: '#64748B' }}>
            Menampilkan <strong>{filteredProposals.length}</strong> proposal sesuai kriteria
          </span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          {/* Baris 1: Pencarian Universal */}
          <div>
            <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748B', display: 'block', marginBottom: '0.35rem' }}>
              Kata Kunci Pencarian (Judul, Nama Peserta, Unit, atau Tag Inovasi)
            </label>
            <div style={{ position: 'relative' }}>
              <Search size={16} color="#94A3B8" style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)' }} />
              <input
                type="text"
                placeholder="Contoh: Otomasi inspeksi uang kertas, efisiensi tinta, Kaizen KBA, AI, sensor..."
                value={draftSearchQuery}
                onChange={(e) => setDraftSearchQuery(e.target.value)}
                onKeyDown={(e) => e.key === 'Enter' && handleApplyFilter()}
                className="form-control"
                style={{ padding: '0.65rem 0.85rem 0.65rem 2.4rem', fontSize: '0.875rem', width: '100%', boxSizing: 'border-box' }}
              />
            </div>
          </div>

          {/* Baris 2: Dropdown Multi-Filter */}
          <div style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))',
            gap: '0.85rem',
            alignItems: 'flex-end'
          }}>
            <div>
              <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748B', display: 'block', marginBottom: '0.35rem' }}>
                Tahun
              </label>
              <select
                value={draftYear}
                onChange={(e) => setDraftYear(e.target.value)}
                className="form-control"
                style={{ padding: '0.55rem 0.75rem', fontSize: '0.8125rem' }}
              >
                {years.map(y => (
                  <option key={y} value={y}>{y === 'ALL' ? 'Semua Tahun' : `Tahun ${y}`}</option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748B', display: 'block', marginBottom: '0.35rem' }}>
                Kategori / Tema IAKA
              </label>
              <select
                value={draftTema}
                onChange={(e) => setDraftTema(e.target.value)}
                className="form-control"
                style={{ padding: '0.55rem 0.75rem', fontSize: '0.8125rem' }}
              >
                {themes.map(t => (
                  <option key={t} value={t}>{t === 'ALL' ? 'Semua Kategori' : t}</option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748B', display: 'block', marginBottom: '0.35rem' }}>
                Unit Kerja Pengusul
              </label>
              <select
                value={draftUnit}
                onChange={(e) => setDraftUnit(e.target.value)}
                className="form-control"
                style={{ padding: '0.55rem 0.75rem', fontSize: '0.8125rem' }}
              >
                {units.map(u => (
                  <option key={u} value={u}>{u === 'ALL' ? 'Semua Unit Kerja' : u}</option>
                ))}
              </select>
            </div>

            <div>
              <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748B', display: 'block', marginBottom: '0.35rem' }}>
                Status Public
              </label>
              <select
                value={draftStatus}
                onChange={(e) => setDraftStatus(e.target.value)}
                className="form-control"
                style={{ padding: '0.55rem 0.75rem', fontSize: '0.8125rem' }}
              >
                <option value="ALL">Semua Status</option>
                <option value="Pemenang">Pemenang Kompetisi</option>
                <option value="Implemented">Implemented / Replikasi</option>
                <option value="Finalis">Finalis</option>
              </select>
            </div>

            <div>
              <label style={{ fontSize: '0.75rem', fontWeight: 700, color: '#64748B', display: 'block', marginBottom: '0.35rem' }}>
                Urutan
              </label>
              <select
                value={draftSortBy}
                onChange={(e) => setDraftSortBy(e.target.value)}
                className="form-control"
                style={{ padding: '0.55rem 0.75rem', fontSize: '0.8125rem' }}
              >
                <option value="latest">Terbaru</option>
                <option value="oldest">Terlama</option>
              </select>
            </div>

            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <button
                onClick={handleApplyFilter}
                className="btn btn-primary"
                style={{
                  flex: 1,
                  padding: '0.55rem 0.75rem',
                  fontSize: '0.8125rem',
                  fontWeight: 700,
                  backgroundColor: '#0052CC',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.35rem'
                }}
              >
                <Search size={14} />
                <span>Cari</span>
              </button>
              <button
                onClick={handleResetFilter}
                className="btn btn-outline"
                style={{
                  padding: '0.55rem 0.75rem',
                  fontSize: '0.8125rem',
                  borderColor: '#CBD5E1',
                  color: '#475569',
                  backgroundColor: '#FFFFFF',
                  fontWeight: 600
                }}
                title="Reset Semua Filter"
              >
                <RotateCcw size={14} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Main Content Layout (Left: Katalog Proposal Cards, Right: Top 3 Juara & 2 Harapan) */}
      <div className="responsive-grid-katalog">

        {/* Kolom Kiri: Katalog Proposal */}
        <section style={{ display: 'flex', flexDirection: 'column', gap: '1rem', minWidth: 0 }}>

          {/* Header Bar: Title & Counter (Tanpa switcher tabel) */}
          <div style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            flexWrap: 'wrap',
            gap: '0.75rem'
          }}>
            <div style={{ display: 'flex', alignItems: 'baseline', gap: '0.75rem', flexWrap: 'wrap' }}>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
                Data Repository Proposal Inovasi & Kaizen
              </h2>
              <span style={{ fontSize: '0.8125rem', color: '#64748B', fontWeight: 500 }}>
                {filteredProposals.length} proposal siap dipelajari
              </span>
            </div>
          </div>

          {/* Tampilan Kartu Dokumen (Card Grid View) Eksklusif */}
          {filteredProposals.length === 0 ? (
            <div className="card" style={{
              padding: '3rem 1.5rem',
              textAlign: 'center',
              color: '#94A3B8',
              backgroundColor: '#FFFFFF',
              borderRadius: 'var(--radius-md)',
              border: '1px dashed #CBD5E1'
            }}>
              <FileText size={44} style={{ margin: '0 auto 0.75rem', opacity: 0.5, color: '#94A3B8' }} />
              <div style={{ fontSize: '1rem', fontWeight: 700, color: '#475569' }}>Tidak ada proposal yang sesuai dengan filter</div>
              <div style={{ fontSize: '0.8125rem', marginTop: '0.35rem', color: '#94A3B8' }}>
                Silakan ubah kata kunci pencarian atau klik tombol Reset di atas.
              </div>
              <button
                onClick={handleResetFilter}
                className="btn btn-outline btn-sm"
                style={{ marginTop: '1.25rem', display: 'inline-flex', alignItems: 'center', gap: '0.35rem' }}
              >
                <RotateCcw size={14} />
                <span>Reset Filter</span>
              </button>
            </div>
          ) : (
            <>
              <div className="responsive-card-grid">
                {paginatedProposals.map((item, index) => {
                  const itemNumber = (currentPage - 1) * itemsPerPage + index + 1;
                  const catBadge = getCategoryBadge(item.kategori || item.tema);
                  const statusBadge = getStatusBadgeStyle(item.statusLomba, item.statusImplementasi);
                  const contentType = getContentTypeInfo(item);
                  const ContentIcon = contentType.icon;

                  return (
                    <div
                      key={item.id}
                      className="card card-hover-lift"
                      style={{
                        padding: '1.25rem',
                        display: 'flex',
                        flexDirection: 'column',
                        justifyContent: 'space-between',
                        backgroundColor: '#FFFFFF',
                        borderRadius: 'var(--radius-md)',
                        border: '1px solid #E2E8F0',
                        minWidth: 0
                      }}
                    >
                      <div>
                        {/* Top Meta */}
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '0.75rem' }}>
                          <span style={{ fontSize: '0.8125rem', fontWeight: 800, color: '#0052CC' }}>
                            Periode {item.tahun}
                          </span>
                          <span style={{
                            padding: '0.15rem 0.5rem',
                            borderRadius: 'var(--radius-full)',
                            fontSize: '0.6875rem',
                            fontWeight: 700,
                            backgroundColor: statusBadge.bg,
                            color: statusBadge.text
                          }}>
                            {statusBadge.label}
                          </span>
                        </div>

                        {/* Judul */}
                        <h3 style={{
                          fontSize: '0.9375rem',
                          fontWeight: 700,
                          color: '#0F172A',
                          lineHeight: 1.35,
                          marginBottom: '0.5rem',
                          display: '-webkit-box',
                          WebkitLineClamp: 2,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden'
                        }}>
                          {item.judul}
                        </h3>

                        {/* Ringkasan */}
                        <p style={{
                          fontSize: '0.78125rem',
                          color: '#64748B',
                          lineHeight: 1.45,
                          marginBottom: '0.85rem',
                          display: '-webkit-box',
                          WebkitLineClamp: 3,
                          WebkitBoxOrient: 'vertical',
                          overflow: 'hidden'
                        }}>
                          {item.ringkasan}
                        </p>

                        {/* Unit & Inovator */}
                        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', fontSize: '0.75rem', color: '#475569', marginBottom: '1rem' }}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                            <Building2 size={13} color="#0052CC" style={{ flexShrink: 0 }} />
                            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.unitPengusul}</span>
                          </div>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                            <Users size={13} color="#7C3AED" style={{ flexShrink: 0 }} />
                            <span style={{ overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>{item.inovator?.split('(')[0]?.trim() || item.inovator}</span>
                          </div>
                        </div>

                        {/* Badges */}
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.35rem' }}>
                          <span style={{
                            padding: '0.15rem 0.5rem',
                            borderRadius: 'var(--radius-full)',
                            fontSize: '0.6875rem',
                            fontWeight: 700,
                            backgroundColor: catBadge.bg,
                            color: catBadge.text,
                            border: `1px solid ${catBadge.border}`
                          }}>
                            {item.kategori || item.tema}
                          </span>

                          <div style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', fontSize: '0.71875rem', color: '#64748B' }}>
                            <ContentIcon size={14} color={contentType.color} />
                            <span>{contentType.label}</span>
                          </div>
                        </div>
                      </div>

                      {/* Actions: Detail & Preview Terproteksi */}
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', borderTop: '1px solid #F1F5F9', paddingTop: '0.85rem' }}>
                        <button
                          onClick={() => setSelectedProposal(item)}
                          className="btn btn-outline btn-sm"
                          style={{
                            flex: 1,
                            padding: '0.45rem',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            borderColor: '#CBD5E1',
                            color: '#0052CC',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.3rem'
                          }}
                        >
                          <Info size={13} />
                          <span>Detail</span>
                        </button>
                        <button
                          onClick={() => handleOpenSecurePreview(item)}
                          className="btn btn-primary btn-sm"
                          style={{
                            flex: 1.2,
                            padding: '0.45rem',
                            fontSize: '0.75rem',
                            fontWeight: 700,
                            backgroundColor: '#0052CC',
                            display: 'flex',
                            alignItems: 'center',
                            justifyContent: 'center',
                            gap: '0.3rem'
                          }}
                        >
                          <Eye size={13} />
                          <span>Preview</span>
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              {/* Bar Navigasi Pagination 1 ... 10 */}
              {totalPages > 1 && (
                <div style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  flexWrap: 'wrap',
                  gap: '0.75rem',
                  padding: '0.85rem 1.25rem',
                  backgroundColor: '#FFFFFF',
                  borderRadius: 'var(--radius-md)',
                  border: '1px solid #E2E8F0',
                  marginTop: '0.5rem'
                }}>
                  <div style={{ fontSize: '0.8125rem', color: '#64748B', fontWeight: 500 }}>
                    Menampilkan <strong>{(currentPage - 1) * itemsPerPage + 1} - {Math.min(currentPage * itemsPerPage, filteredProposals.length)}</strong> dari total <strong>{filteredProposals.length}</strong> proposal
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
                    <button
                      onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                      disabled={currentPage === 1}
                      className="btn btn-outline btn-sm"
                      style={{
                        padding: '0.35rem 0.65rem',
                        fontSize: '0.75rem',
                        opacity: currentPage === 1 ? 0.5 : 1,
                        cursor: currentPage === 1 ? 'not-allowed' : 'pointer'
                      }}
                    >
                      ◀ Sebelumnya
                    </button>

                    {/* Page Numbers with 1 ... 10 style */}
                    {Array.from({ length: totalPages }, (_, i) => i + 1)
                      .filter(page => page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1)
                      .reduce((acc, page, idx, arr) => {
                        if (idx > 0 && page - arr[idx - 1] > 1) {
                          acc.push('...');
                        }
                        acc.push(page);
                        return acc;
                      }, [])
                      .map((p, idx) => (
                        typeof p === 'number' ? (
                          <button
                            key={idx}
                            onClick={() => setCurrentPage(p)}
                            style={{
                              minWidth: '32px',
                              height: '32px',
                              padding: '0 0.35rem',
                              borderRadius: '6px',
                              fontSize: '0.8125rem',
                              fontWeight: 700,
                              border: p === currentPage ? '1px solid #0052CC' : '1px solid #E2E8F0',
                              backgroundColor: p === currentPage ? '#0052CC' : '#FFFFFF',
                              color: p === currentPage ? '#FFFFFF' : '#475569',
                              cursor: 'pointer',
                              transition: 'all 0.15s'
                            }}
                          >
                            {p}
                          </button>
                        ) : (
                          <span key={idx} style={{ padding: '0 0.25rem', color: '#94A3B8', fontWeight: 700 }}>
                            ...
                          </span>
                        )
                      ))
                    }

                    <button
                      onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                      disabled={currentPage === totalPages}
                      className="btn btn-outline btn-sm"
                      style={{
                        padding: '0.35rem 0.65rem',
                        fontSize: '0.75rem',
                        opacity: currentPage === totalPages ? 0.5 : 1,
                        cursor: currentPage === totalPages ? 'not-allowed' : 'pointer'
                      }}
                    >
                      Selanjutnya ▶
                    </button>
                  </div>
                </div>
              )}
            </>
          )}
        </section>

        {/* Kolom Kanan: Top 3 Juara & 3 Harapan Dosen */}
        <aside style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

          {/* Panel: Top 3 Juara & 3 Harapan Dosen */}
          <div style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 'var(--radius-md)',
            padding: '1.25rem',
            border: '1px solid #E2E8F0',
            boxShadow: '0 1px 3px rgba(0,0,0,0.04)'
          }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem' }}>
                <Trophy size={18} color="#D97706" />
                <h3 style={{ fontSize: '0.9375rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
                  Top 3 Juara & 3 Harapan
                </h3>
              </div>
              <span style={{ fontSize: '0.6875rem', color: '#64748B', fontWeight: 600 }}>
                Hall of Fame
              </span>
            </div>

            {/* List 3 Juara & 2 Harapan */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {topWinnersAndHonorable.map((item) => (
                <div
                  key={item.id}
                  onClick={() => {
                    const found = publicProposals.find(p => p.id === item.id || p.judul.includes(item.judul.substring(0, 15)));
                    if (found) handleOpenSecurePreview(found);
                  }}
                  style={{
                    display: 'flex',
                    flexDirection: 'column',
                    gap: '0.35rem',
                    cursor: 'pointer',
                    padding: '0.75rem',
                    backgroundColor: '#F8FAFC',
                    borderRadius: 'var(--radius-sm)',
                    border: `1px solid ${item.borderColor}`,
                    transition: 'all 0.15s ease'
                  }}
                  className="card-hover-lift"
                  title="Klik untuk melihat pratinjau terproteksi"
                >
                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                    <span style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.25rem',
                      fontSize: '0.6875rem',
                      fontWeight: 800,
                      color: item.badgeColor,
                      backgroundColor: item.badgeBg,
                      padding: '0.15rem 0.5rem',
                      borderRadius: 'var(--radius-full)'
                    }}>
                      <Medal size={12} />
                      {item.rankTitle}
                    </span>
                    <span style={{ fontSize: '0.6875rem', color: '#64748B', fontWeight: 600 }}>
                      Tahun {item.tahun}
                    </span>
                  </div>

                  <div style={{
                    fontSize: '0.8125rem',
                    fontWeight: 700,
                    color: '#0F172A',
                    lineHeight: 1.35,
                    display: '-webkit-box',
                    WebkitLineClamp: 2,
                    WebkitBoxOrient: 'vertical',
                    overflow: 'hidden'
                  }}>
                    {item.judul}
                  </div>

                  <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginTop: '0.15rem' }}>
                    <span style={{ fontSize: '0.6875rem', color: '#64748B' }}>
                      {item.unitPengusul}
                    </span>
                    <span style={{ fontSize: '0.6875rem', color: '#0052CC', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                      <Eye size={12} />
                      Preview →
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>

        </aside>
      </div>

      {/* Section FAQ: Vertikal Accordion Buka-Tutup Interaktif */}
      <section style={{
        backgroundColor: '#FFFFFF',
        borderRadius: 'var(--radius-md)',
        padding: '1.5rem',
        border: '1px solid #E2E8F0',
        boxShadow: '0 1px 3px rgba(0,0,0,0.04)'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1.25rem' }}>
          <HelpCircle size={20} color="#0052CC" />
          <div>
            <h3 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#0F172A', margin: 0 }}>
              Tanya Jawab Seputar Repositori IAKA HUB 360°
            </h3>
            <p style={{ fontSize: '0.78125rem', color: '#64748B', margin: '0.15rem 0 0 0' }}>
              Klik pertanyaan di bawah untuk membuka dan menutup penjelasan detail:
            </p>
          </div>
        </div>

        {/* Vertical Accordion List */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
          {faqList.map((faq, index) => {
            const isOpen = openFaqIndex === index;
            return (
              <div
                key={faq.id}
                style={{
                  border: '1px solid #E2E8F0',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: isOpen ? '#F8FAFC' : '#FFFFFF',
                  transition: 'all 0.2s ease',
                  overflow: 'hidden'
                }}
              >
                {/* Accordion Header / Question Bar */}
                <div
                  onClick={() => setOpenFaqIndex(isOpen ? null : index)}
                  style={{
                    padding: '0.95rem 1.15rem',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    cursor: 'pointer',
                    gap: '1rem',
                    backgroundColor: isOpen ? '#EFF6FF' : 'transparent',
                    userSelect: 'none'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                    <span style={{
                      width: '24px',
                      height: '24px',
                      borderRadius: '50%',
                      backgroundColor: isOpen ? '#0052CC' : '#E2E8F0',
                      color: isOpen ? '#FFFFFF' : '#475569',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: '0.75rem',
                      fontWeight: 800,
                      flexShrink: 0
                    }}>
                      {index + 1}
                    </span>
                    <span style={{
                      fontSize: '0.875rem',
                      fontWeight: isOpen ? 800 : 700,
                      color: isOpen ? '#0052CC' : '#0F172A'
                    }}>
                      {faq.question}
                    </span>
                  </div>

                  {/* Panah Tutup Buka (Chevron Icon) */}
                  <div style={{
                    color: isOpen ? '#0052CC' : '#94A3B8',
                    transition: 'transform 0.2s ease',
                    transform: isOpen ? 'rotate(180deg)' : 'rotate(0deg)'
                  }}>
                    <ChevronDown size={18} />
                  </div>
                </div>

                {/* Accordion Content / Answer Body */}
                {isOpen && (
                  <div style={{
                    padding: '1rem 1.25rem 1.15rem 3.15rem',
                    fontSize: '0.8125rem',
                    color: '#334155',
                    lineHeight: 1.6,
                    borderTop: '1px solid #E2E8F0',
                    backgroundColor: '#FFFFFF'
                  }}>
                    {faq.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Modal Detail Metadata Lengkap (Dengan Aksi Buka Pratinjau Terproteksi) */}
      {selectedProposal && (
        <Modal
          isOpen={!!selectedProposal}
          onClose={() => setSelectedProposal(null)}
          title={`Detail Metadata Inovasi: ${selectedProposal.kode}`}
          maxWidth="760px"
          footer={
            <>
              <button onClick={() => setSelectedProposal(null)} className="btn btn-secondary btn-sm">
                Tutup
              </button>
              <button
                onClick={() => {
                  const prop = selectedProposal;
                  setSelectedProposal(null);
                  handleOpenSecurePreview(prop);
                }}
                className="btn btn-primary btn-sm"
                style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', backgroundColor: '#0052CC' }}
              >
                <Eye size={14} />
                <span>Buka Pratinjau Terproteksi</span>
              </button>
            </>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {/* Header Modal */}
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <StatusBadge status={selectedProposal.statusLomba} />
                <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#0052CC', backgroundColor: '#EFF6FF', padding: '0.15rem 0.5rem', borderRadius: '4px' }}>
                  Periode {selectedProposal.tahun}
                </span>
                <span style={{ fontSize: '0.75rem', color: '#64748B' }}>
                  Kode: <strong>{selectedProposal.kode}</strong>
                </span>
              </div>
              <h2 style={{ fontSize: '1.25rem', fontWeight: 800, color: '#0F172A', lineHeight: 1.35 }}>
                {selectedProposal.judul}
              </h2>
            </div>

            {/* Grid Metadata */}
            <div className="form-row-2" style={{
              backgroundColor: '#F8FAFC',
              padding: '1.15rem',
              borderRadius: 'var(--radius-sm)',
              border: '1px solid #E2E8F0',
              fontSize: '0.8125rem'
            }}>
              <div>
                <span style={{ color: '#64748B', display: 'block', fontSize: '0.75rem', marginBottom: '0.15rem' }}>Unit Kerja Pengusul:</span>
                <strong style={{ color: '#0F172A' }}>{selectedProposal.unitPengusul}</strong>
              </div>
              <div>
                <span style={{ color: '#64748B', display: 'block', fontSize: '0.75rem', marginBottom: '0.15rem' }}>Tim Inovator:</span>
                <strong style={{ color: '#0F172A' }}>{selectedProposal.inovator}</strong>
              </div>
              <div>
                <span style={{ color: '#64748B', display: 'block', fontSize: '0.75rem', marginBottom: '0.15rem' }}>Kategori / Tema:</span>
                <strong style={{ color: '#0F172A' }}>{selectedProposal.kategori || selectedProposal.tema}</strong>
              </div>
              <div>
                <span style={{ color: '#64748B', display: 'block', fontSize: '0.75rem', marginBottom: '0.15rem' }}>Status Implementasi / Replikasi:</span>
                <strong style={{ color: '#059669' }}>{selectedProposal.statusImplementasi || 'Implemented'}</strong>
              </div>
            </div>

            {/* Ringkasan Inovasi */}
            <div>
              <h4 style={{ fontSize: '0.875rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.35rem' }}>
                1. Ringkasan Gagasan Inovasi
              </h4>
              <p style={{ fontSize: '0.8125rem', color: '#475569', lineHeight: 1.6, margin: 0 }}>
                {selectedProposal.ringkasan}
              </p>
            </div>

            {/* Masalah yang Dihadapi */}
            {selectedProposal.masalah && (
              <div>
                <h4 style={{ fontSize: '0.875rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.35rem' }}>
                  2. Latar Belakang & Identifikasi Masalah
                </h4>
                <p style={{ fontSize: '0.8125rem', color: '#475569', lineHeight: 1.6, margin: 0 }}>
                  {selectedProposal.masalah}
                </p>
              </div>
            )}

            {/* Manfaat & Dampak ROI */}
            {selectedProposal.manfaat && (
              <div>
                <h4 style={{ fontSize: '0.875rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.35rem' }}>
                  3. Manfaat, Dampak & Analisis ROI
                </h4>
                <p style={{ fontSize: '0.8125rem', color: '#475569', lineHeight: 1.6, margin: 0 }}>
                  {selectedProposal.manfaat}
                </p>
              </div>
            )}

            {/* Lampiran Naskah Terproteksi */}
            <div>
              <h4 style={{ fontSize: '0.875rem', fontWeight: 800, color: '#0F172A', marginBottom: '0.5rem' }}>
                Berkas Naskah Inovasi (Pratinjau Terproteksi)
              </h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {(selectedProposal.files || [
                  { nama: `${selectedProposal.kode}_Makalah_Lengkap.pdf`, ukuran: '3.4 MB', jenis: 'Makalah' },
                  { nama: `${selectedProposal.kode}_Slide_Presentasi.pptx`, ukuran: '8.2 MB', jenis: 'Slide Deck' }
                ]).map((file, idx) => (
                  <div
                    key={idx}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.65rem 0.85rem',
                      backgroundColor: '#F8FAFC',
                      borderRadius: 'var(--radius-xs)',
                      border: '1px solid #E2E8F0'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <FileText size={16} color="#0052CC" />
                      <div>
                        <div style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#0F172A' }}>
                          {file.nama}
                        </div>
                        <div style={{ fontSize: '0.6875rem', color: '#64748B' }}>
                          {file.jenis || 'Dokumen Resmi'} • {file.ukuran || '4.2 MB'} • Status: <strong style={{ color: '#0052CC' }}>Anti-Screenshot Protected</strong>
                        </div>
                      </div>
                    </div>
                    <button
                      onClick={() => {
                        const prop = selectedProposal;
                        setSelectedProposal(null);
                        handleOpenSecurePreview(prop, file);
                      }}
                      className="btn btn-outline btn-sm"
                      style={{ fontSize: '0.75rem', padding: '0.35rem 0.65rem', color: '#0052CC', borderColor: '#BFDBFE', backgroundColor: '#EFF6FF', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.25rem' }}
                    >
                      <Eye size={12} />
                      <span>Preview</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* Protected Document Viewer Modal (Anti-Screenshot Shield, Anti-Copy, No Download) */}
      {previewProposal && (
        <ProtectedDocumentViewer
          isOpen={!!previewProposal}
          onClose={() => {
            setPreviewProposal(null);
            setPreviewFile(null);
          }}
          proposal={previewProposal}
          file={previewFile}
        />
      )}

    </div>
  );
};
