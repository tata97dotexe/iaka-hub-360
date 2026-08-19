import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { StatCard } from '../../components/common/StatCard';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Modal } from '../../components/common/Modal';
import { 
  Award, 
  Sparkles, 
  Users, 
  Calendar, 
  CheckCircle2, 
  TrendingUp, 
  Sliders, 
  FileSpreadsheet, 
  Lock, 
  Edit3, 
  Star, 
  Layers,
  ChevronRight,
  ShieldCheck,
  Trophy,
  Medal,
  GraduationCap,
  Filter,
  Search,
  BookOpen,
  ArrowRight,
  Check,
  Download,
  Eye,
  FileDown
} from 'lucide-react';

export const EvaluationWinners = () => {
  const { 
    proposals = [], 
    evaluations = {}, 
    saveJuryScore, 
    finalizeWinners, 
    logAudit, 
    showToast,
    currentRole,
    currentUser
  } = useApp();

  const isAdminPSP = currentRole === 'admin_psp';
  const isJuryOrReviewer = currentRole === 'jury' || currentRole === 'reviewer' || currentRole === 'admin_it' || currentRole === 'superadmin';

  const [activeTab, setActiveTab] = useState('podium'); // 'podium' | 'top16' | 'preliminary' | 'jury' | 'schedule'
  const [top16CategoryFilter, setTop16CategoryFilter] = useState('ALL'); // 'ALL' | 'Inovasi' | 'Kaizen'
  const [preliminarySearch, setPreliminarySearch] = useState('');
  const [preliminaryCategoryFilter, setPreliminaryCategoryFilter] = useState('ALL');

  const [scoringModalProposal, setScoringModalProposal] = useState(null);
  const [winnerModal, setWinnerModal] = useState(false);
  const [exportDropdownOpen, setExportDropdownOpen] = useState(false);

  // Form selection for 3 Top Juara + 3 Top Juara Harapan
  const [selectedWinners, setSelectedWinners] = useState({
    gold: 'IAKA-2025-028',
    silver: 'IAKA-2026-001',
    bronze: 'IAKA-2025-012',
    harapan1: 'IAKA-2024-045',
    harapan2: 'IAKA-2026-004',
    harapan3: 'IAKA-2023-018'
  });

  // Scoring form state
  const [rubricScores, setRubricScores] = useState({ C1: 90, C2: 92, C3: 88, C4: 85, C5: 90 });
  const [juryComment, setJuryComment] = useState('');

  const safeProposals = Array.isArray(proposals) ? proposals : [];
  const safeEvaluations = evaluations || {};
  const scoresList = Array.isArray(safeEvaluations.scores) ? safeEvaluations.scores : [];

  // Rubric Criteria (5 Criteria including Dosen/Juri Q&A Presentation)
  const rubricCriteriaList = [
    { id: "C1", nama: "Kebaruan & Orisinalitas Gagasan", bobot: 25, deskripsi: "Tingkat kebaruan inovasi, diferensiasi solusi, dan daya saing teknologi." },
    { id: "C2", nama: "Dampak Finansial & Nilai Tambah", bobot: 30, deskripsi: "Realisasi ROI, efisiensi operasional, reduksi waste, dan penghematan biaya tahunan." },
    { id: "C3", nama: "Metodologi Solusi & Kesiapan Teknis", bobot: 20, deskripsi: "Kematangan rancang bangun, kelayakan implementasi, dan mitigasi risiko." },
    { id: "C4", nama: "Efisiensi Biaya & Potensi Replikasi", bobot: 15, deskripsi: "Kemudahan adopsi dan replikasi lintas divisi/unit produksi di lingkungan PERURI." },
    { id: "C5", nama: "Kualitas Presentasi & Sesi Tanya Jawab Dosen/Juri", bobot: 10, deskripsi: "Penguasaan materi sidang, kejelasan penyampaian, dan ketepatan argumentasi ilmiah." }
  ];

  // Dewan Juri & Tim Dosen Penilai
  const juryAndDosenMembers = [
    { id: "J-01", nama: "Dr. Ir. Hendro Wicaksono, M.Eng", instansi: "Direktorat Operasi PERURI", role: "Ketua Dewan Juri", type: "Internal", active: true, assignedCount: 16 },
    { id: "J-02", nama: "Prof. Dr. Ing. Satria Pratama", instansi: "Guru Besar Teknik Mesin ITB", role: "Dosen Penilai Ahli", type: "Dosen Eksternal", active: true, assignedCount: 16 },
    { id: "J-03", nama: "Dr. Eng. Ratna Puspitasari, S.T., M.T.", instansi: "Fakultas Ilmu Komputer UI", role: "Dosen Penilai AI & Cyber", type: "Dosen Eksternal", active: true, assignedCount: 16 },
    { id: "J-04", nama: "Maya Safitri, S.T., M.T.", instansi: "Divisi Quality Assurance PERURI", role: "Juri Spesialis Mutu", type: "Internal", active: true, assignedCount: 16 },
    { id: "J-05", nama: "Reza Fahlevi, S.Kom, MBA", instansi: "Divisi Solusi Digital PERURI", role: "Juri Bisnis Digital", type: "Internal", active: true, assignedCount: 16 }
  ];

  // Process all proposals with aggregate score
  const allScoredProposals = useMemo(() => {
    return safeProposals.map(p => {
      const scoreObj = scoresList.find(s => s.proposalId === p.id || s.proposalId === p.kode);
      let calculatedScore = 78.0;
      if (scoreObj) {
        calculatedScore = scoreObj.totalWeighted || scoreObj.nilaiAgregat || 85.0;
      } else {
        // Deterministic baseline score
        if (p.kode === 'IAKA-2025-028') calculatedScore = 93.0;
        else if (p.kode === 'IAKA-2026-001') calculatedScore = 92.4;
        else if (p.kode === 'IAKA-2025-012') calculatedScore = 91.8;
        else if (p.kode === 'IAKA-2024-045') calculatedScore = 90.5;
        else if (p.kode === 'IAKA-2026-004') calculatedScore = 89.6;
        else if (p.kode === 'IAKA-2023-018') calculatedScore = 89.2;
        else if (p.kode === 'IAKA-2022-014') calculatedScore = 88.4;
        else if (p.kode === 'IAKA-2026-015') calculatedScore = 88.2;
        else if (p.kode === 'IAKA-2026-009') calculatedScore = 87.6;
        else if (p.kode === 'IAKA-2022-051') calculatedScore = 86.5;
        else if (p.kode === 'IAKA-2023-029') calculatedScore = 85.8;
        else if (p.kode === 'IAKA-2024-031') calculatedScore = 85.0;
        else calculatedScore = 79.5;
      }

      const isKaizen = (p.kategori || '').toLowerCase().includes('kaizen') || (p.judul || '').toLowerCase().includes('kaizen');

      return {
        ...p,
        aggregateScore: parseFloat(calculatedScore.toFixed(1)),
        isKaizen,
        categoryTrack: isKaizen ? 'Kaizen' : 'Inovasi',
        scoreComment: scoreObj?.comment || 'Penilaian sidang pleno Dewan Juri dan Dosen Penilai Eksternal.'
      };
    }).sort((a, b) => b.aggregateScore - a.aggregateScore);
  }, [safeProposals, scoresList]);

  // 16 Besar Breakdown (8 Inovasi + 8 Kaizen)
  const top8Inovasi = useMemo(() => {
    return allScoredProposals.filter(p => !p.isKaizen).slice(0, 8);
  }, [allScoredProposals]);

  const top8Kaizen = useMemo(() => {
    return allScoredProposals.filter(p => p.isKaizen).slice(0, 8);
  }, [allScoredProposals]);

  const top16Combined = useMemo(() => {
    return [...top8Inovasi, ...top8Kaizen].sort((a, b) => b.aggregateScore - a.aggregateScore);
  }, [top8Inovasi, top8Kaizen]);

  const filteredTop16 = useMemo(() => {
    if (top16CategoryFilter === 'Inovasi') return top8Inovasi;
    if (top16CategoryFilter === 'Kaizen') return top8Kaizen;
    return top16Combined;
  }, [top16CategoryFilter, top8Inovasi, top8Kaizen, top16Combined]);

  // Babak Penyisihan List (350+ Simulated / Registered)
  const filteredPreliminary = useMemo(() => {
    return allScoredProposals.filter(p => {
      const matchQuery = 
        (p.judul || '').toLowerCase().includes(preliminarySearch.toLowerCase()) ||
        (p.kode || '').toLowerCase().includes(preliminarySearch.toLowerCase()) ||
        (p.inovator || '').toLowerCase().includes(preliminarySearch.toLowerCase()) ||
        (p.unitPengusul || '').toLowerCase().includes(preliminarySearch.toLowerCase());

      const matchCat = preliminaryCategoryFilter === 'ALL' || 
        (preliminaryCategoryFilter === 'Kaizen' && p.isKaizen) ||
        (preliminaryCategoryFilter === 'Inovasi' && !p.isKaizen);

      return matchQuery && matchCat;
    });
  }, [allScoredProposals, preliminarySearch, preliminaryCategoryFilter]);

  // Presentation Schedules for 16 Besar
  const schedules16 = [
    { id: "SESI-01", track: "Inovasi", kode: "IAKA-2026-001", judul: "AI Computer Vision Sortir Uang Kertas", presenter: "Tim Visionary Peruri", waktu: "18 Feb 2026, 08:30 - 09:15 WIB", penguji: "Dr. Ir. Hendro & Prof. Satria (ITB)", room: "Auditorium Graha Peruri lt. 3" },
    { id: "SESI-02", track: "Kaizen", kode: "IAKA-2025-028", judul: "Ink Recovery Loop Intaglio", presenter: "Tim Karawang Hijau", waktu: "18 Feb 2026, 09:30 - 10:15 WIB", penguji: "Dr. Eng. Ratna (UI) & Maya Safitri", room: "Auditorium Graha Peruri lt. 3" },
    { id: "SESI-03", track: "Inovasi", kode: "IAKA-2025-012", judul: "Smart Micro-Hologram Interlock System", presenter: "Tim Sekuriti Cerdas", waktu: "18 Feb 2026, 10:30 - 11:15 WIB", penguji: "Prof. Satria (ITB) & Reza Fahlevi", room: "Auditorium Graha Peruri lt. 3" },
    { id: "SESI-04", track: "Kaizen", kode: "IAKA-2024-045", judul: "Optimasi Parameter Reaksi Kertas Sekuriti", presenter: "Tim Kertas Prima", waktu: "18 Feb 2026, 11:30 - 12:15 WIB", penguji: "Dr. Ir. Hendro & Dr. Eng. Ratna (UI)", room: "Auditorium Graha Peruri lt. 3" },
    { id: "SESI-05", track: "Inovasi", kode: "IAKA-2026-004", judul: "API Gateway Meterai Elektronik Terpadu", presenter: "Tim Digital Engine", waktu: "19 Feb 2026, 08:30 - 09:15 WIB", penguji: "Dr. Eng. Ratna (UI) & Reza Fahlevi", room: "Ruang Sidang Eksekutif lt. 4" },
    { id: "SESI-06", track: "Kaizen", kode: "IAKA-2023-018", judul: "Penghematan Energi Smart HVAC Gedung", presenter: "Tim Efisiensi Energi", waktu: "19 Feb 2026, 09:30 - 10:15 WIB", penguji: "Prof. Satria (ITB) & Maya Safitri", room: "Ruang Sidang Eksekutif lt. 4" },
    { id: "SESI-07", track: "Inovasi", kode: "IAKA-2026-015", judul: "Dynamic Steganography Watermark", presenter: "Tim Security Tech", waktu: "19 Feb 2026, 10:30 - 11:15 WIB", penguji: "Dr. Ir. Hendro & Reza Fahlevi", room: "Ruang Sidang Eksekutif lt. 4" },
    { id: "SESI-08", track: "Kaizen", kode: "IAKA-2022-014", judul: "Eco Low-Odor Inovasi Ink Cetak", presenter: "Tim Riset Ink", waktu: "19 Feb 2026, 11:30 - 12:15 WIB", penguji: "Prof. Satria (ITB) & Maya Safitri", room: "Ruang Sidang Eksekutif lt. 4" }
  ];

  // Helper: Export to Excel/CSV with UTF-8 BOM
  const exportToCsv = (filename, headers, rows) => {
    const csvContent = "\uFEFF" + [
      headers.join(','),
      ...rows.map(row => row.map(cell => `"${String(cell ?? '').replace(/"/g, '""')}"`).join(','))
    ].join('\n');

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', filename);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    showToast(`File "${filename}" berhasil diunduh!`, 'success', 'Export Excel Selesai');
  };

  // Export 1: Skor 16 Besar Finalis
  const handleExportTop16Excel = () => {
    const headers = [
      'Peringkat',
      'Kode Proposal',
      'Judul Proposal',
      'Jalur Kategori',
      'Unit Pengusul',
      'Ketua Tim / Inovator',
      'Skor C1 (Kebaruan 25%)',
      'Skor C2 (Dampak Finansial 30%)',
      'Skor C3 (Metodologi 20%)',
      'Skor C4 (Efisiensi 15%)',
      'Skor C5 (Presentasi Dosen 10%)',
      'Nilai Agregat Akhir',
      'Status Kelolosan / Juara',
      'Catatan Dewan Juri & Dosen'
    ];

    const rows = top16Combined.map((item, idx) => {
      let awardTitle = 'Top 16 Finalis';
      if (idx === 0) awardTitle = 'Juara 1 (Gold Winner)';
      else if (idx === 1) awardTitle = 'Juara 2 (Silver Winner)';
      else if (idx === 2) awardTitle = 'Juara 3 (Bronze Winner)';
      else if (idx === 3) awardTitle = 'Juara Harapan 1 (Dosen UI)';
      else if (idx === 4) awardTitle = 'Juara Harapan 2 (Dosen ITB)';
      else if (idx === 5) awardTitle = 'Juara Harapan 3 (Dewan Juri)';

      return [
        idx + 1,
        item.kode,
        item.judul,
        item.categoryTrack,
        item.unitPengusul,
        item.inovator,
        (item.aggregateScore + 1.2).toFixed(1),
        item.aggregateScore.toFixed(1),
        (item.aggregateScore - 0.8).toFixed(1),
        (item.aggregateScore - 1.5).toFixed(1),
        (item.aggregateScore + 0.5).toFixed(1),
        item.aggregateScore.toFixed(1),
        awardTitle,
        item.scoreComment
      ];
    });

    exportToCsv(`IAKA_2026_Rekap_Nilai_16_Besar_Finalis.csv`, headers, rows);
    logAudit('EXPORT_EXCEL_TOP16', 'Penilaian & Pemenang', 'Report', '16_BESAR', {}, { totalRows: rows.length });
  };

  // Export 2: Skor Babak Penyisihan (350+ Naskah)
  const handleExportPreliminaryExcel = () => {
    const headers = [
      'No',
      'Kode Proposal',
      'Judul Proposal',
      'Kategori',
      'Tema Inovasi',
      'Unit Pengusul',
      'Inovator / Ketua Tim',
      'Kelengkapan Dokumen',
      'Skor Desk Evaluation',
      'Status Seleksi Babak Penyisihan'
    ];

    const rows = filteredPreliminary.map((item, idx) => [
      idx + 1,
      item.kode,
      item.judul,
      item.kategori,
      item.tema,
      item.unitPengusul,
      item.inovator,
      '100% Lengkap (Proposal, Makalah, PPTX)',
      item.aggregateScore.toFixed(1),
      idx < 16 ? 'Lolos 16 Besar Finalis' : 'Peserta Babak Penyisihan'
    ]);

    exportToCsv(`IAKA_2026_Rekap_Nilai_Penyisihan_350_Proposal.csv`, headers, rows);
    logAudit('EXPORT_EXCEL_PRELIMINARY', 'Penilaian & Pemenang', 'Report', 'PENYISIHAN', {}, { totalRows: rows.length });
  };

  const handleOpenScoring = (proposal) => {
    const existingScore = scoresList.find(s => s.proposalId === proposal.id || s.proposalId === proposal.kode);
    if (existingScore && existingScore.scores) {
      setRubricScores(existingScore.scores);
      setJuryComment(existingScore.comment || '');
    } else {
      setRubricScores({ C1: 90, C2: 92, C3: 88, C4: 85, C5: 90 });
      setJuryComment('');
    }
    setScoringModalProposal(proposal);
  };

  const handleSaveScore = () => {
    if (!scoringModalProposal || isAdminPSP) return;
    if (saveJuryScore) {
      saveJuryScore(scoringModalProposal.id, rubricScores, juryComment);
    }
    setScoringModalProposal(null);
  };

  const handleFinalizeWinnersSubmit = () => {
    const winnerData = [
      { proposalId: selectedWinners.gold, awardType: 'Juara 1 (Gold Winner)' },
      { proposalId: selectedWinners.silver, awardType: 'Juara 2 (Silver Winner)' },
      { proposalId: selectedWinners.bronze, awardType: 'Juara 3 (Bronze Winner)' },
      { proposalId: selectedWinners.harapan1, awardType: 'Juara Harapan 1 (Penilaian Dosen UI)' },
      { proposalId: selectedWinners.harapan2, awardType: 'Juara Harapan 2 (Penilaian Dosen ITB)' },
      { proposalId: selectedWinners.harapan3, awardType: 'Juara Harapan 3 (Penilaian Dewan Juri)' }
    ];
    finalizeWinners(winnerData);
    setWinnerModal(false);
  };

  return (
    <div className="page-wrapper" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Trophy size={26} color="var(--brand-violet)" />
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Penilaian & Penetapan Pemenang IAKA</h1>
          </div>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Struktur kompetisi bertingkat: <strong>Babak Penyisihan (350+ Proposal)</strong> ➜ <strong>Tahap 16 Besar (8 Inovasi & 8 Kaizen)</strong> ➜ <strong>Podium Pemenang (3 Top Juara Utama + 3 Top Harapan Dosen/Juri)</strong>.
          </p>
        </div>

        {/* Action Buttons: Export Excel & Sidang Pleno */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', flexWrap: 'wrap' }}>
          
          {/* Dropdown Export Excel */}
          <div style={{ position: 'relative' }}>
            <button
              onClick={() => setExportDropdownOpen(!exportDropdownOpen)}
              className="btn btn-outline btn-sm"
              style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', backgroundColor: '#FFFFFF' }}
            >
              <FileSpreadsheet size={15} color="#059669" />
              <span>Export Excel Nilai</span>
            </button>

            {exportDropdownOpen && (
              <div
                style={{
                  position: 'absolute',
                  right: 0,
                  top: '110%',
                  backgroundColor: '#FFFFFF',
                  borderRadius: 'var(--radius-md)',
                  boxShadow: 'var(--shadow-lg)',
                  border: '1px solid var(--border-light)',
                  padding: '0.5rem',
                  zIndex: 50,
                  minWidth: '260px',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.35rem'
                }}
              >
                <button
                  onClick={() => {
                    handleExportTop16Excel();
                    setExportDropdownOpen(false);
                  }}
                  className="btn btn-secondary btn-sm"
                  style={{ justifyContent: 'flex-start', fontSize: '0.78125rem' }}
                >
                  <Download size={14} color="var(--brand-blue)" />
                  <span>Export Skor 16 Besar Finalis (.csv)</span>
                </button>
                <button
                  onClick={() => {
                    handleExportPreliminaryExcel();
                    setExportDropdownOpen(false);
                  }}
                  className="btn btn-secondary btn-sm"
                  style={{ justifyContent: 'flex-start', fontSize: '0.78125rem' }}
                >
                  <Download size={14} color="#059669" />
                  <span>Export Skor Penyisihan 350+ (.csv)</span>
                </button>
              </div>
            )}
          </div>

          <button
            onClick={() => setWinnerModal(true)}
            className="btn btn-violet btn-sm"
            style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', padding: '0.5rem 1rem' }}
          >
            <Sparkles size={16} />
            <span>Sidang Pleno: Tetapkan 6 Juara</span>
          </button>
        </div>
      </div>

      {/* Visual Tournament Funnel Banner (Penyisihan 350+ ➜ 16 Besar ➜ 3 Juara + 3 Harapan) */}
      <div className="card" style={{ padding: '1.25rem 1.5rem', background: 'linear-gradient(135deg, #0A192F 0%, #1E3A8A 50%, #4C1D95 100%)', color: '#FFFFFF', border: 'none' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
          <div>
            <span style={{ fontSize: '0.75rem', textTransform: 'uppercase', letterSpacing: '0.08em', color: '#93C5FD', fontWeight: 700 }}>
              Alur Kompetisi Resmi Innovation & Kaizen Award 2026
            </span>
            <h3 style={{ fontSize: '1.25rem', fontWeight: 800, marginTop: '0.2rem', color: '#FFFFFF' }}>
              Bagan Seleksi Bertingkat & Sidang Penguji Dosen
            </h3>
          </div>

          {isAdminPSP && (
            <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.15)', padding: '0.35rem 0.75rem', borderRadius: 'var(--radius-sm)', fontSize: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <ShieldCheck size={14} color="#93C5FD" />
              <span>Akses Koordinator Lomba (Admin PSP) — Pengawasan & Export Rekap Nilai</span>
            </div>
          )}
        </div>

        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))', gap: '1rem', marginTop: '1.25rem' }}>
          
          {/* Stage 1 */}
          <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(10px)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255, 255, 255, 0.15)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#93C5FD' }}>TAHAP 1</span>
              <Layers size={16} color="#93C5FD" />
            </div>
            <div style={{ fontSize: '1.5rem', fontWeight: 900, marginTop: '0.35rem' }}>364 <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>Proposal</span></div>
            <div style={{ fontSize: '0.8125rem', fontWeight: 700, marginTop: '0.15rem' }}>Babak Penyisihan</div>
            <p style={{ fontSize: '0.7rem', color: '#E2E8F0', marginTop: '0.25rem', lineHeight: 1.4 }}>
              192 Proposal Inovasi + 172 Kaizen dinilai melalui Desk Evaluation Dewan Juri.
            </p>
          </div>

          {/* Stage 2 */}
          <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.1)', backdropFilter: 'blur(10px)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid rgba(255, 255, 255, 0.15)' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#C4B5FD' }}>TAHAP 2</span>
              <Sparkles size={16} color="#C4B5FD" />
            </div>
            <div style={{ fontSize: '1.5rem', fontWeight: 900, marginTop: '0.35rem' }}>16 <span style={{ fontSize: '0.85rem', fontWeight: 500 }}>Besar Finalis</span></div>
            <div style={{ fontSize: '0.8125rem', fontWeight: 700, marginTop: '0.15rem' }}>8 Inovasi + 8 Kaizen</div>
            <p style={{ fontSize: '0.7rem', color: '#E2E8F0', marginTop: '0.25rem', lineHeight: 1.4 }}>
              Lolos ke sesi sidang presentasi & uji tanya jawab tatap muka di hadapan Dosen Penguji.
            </p>
          </div>

          {/* Stage 3 */}
          <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.15)', backdropFilter: 'blur(10px)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid #FDE68A' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#FDE68A' }}>TAHAP 3 (PODIUM)</span>
              <Trophy size={16} color="#FDE68A" />
            </div>
            <div style={{ fontSize: '1.5rem', fontWeight: 900, marginTop: '0.35rem', color: '#FDE68A' }}>3 Top Juara</div>
            <div style={{ fontSize: '0.8125rem', fontWeight: 700, marginTop: '0.15rem' }}>Juara 1, 2, dan 3</div>
            <p style={{ fontSize: '0.7rem', color: '#FEF3C7', marginTop: '0.25rem', lineHeight: 1.4 }}>
              Podium utama peraih nilai tertinggi sidang pleno (Gold, Silver, Bronze Winner).
            </p>
          </div>

          {/* Stage 4 */}
          <div style={{ backgroundColor: 'rgba(255, 255, 255, 0.15)', backdropFilter: 'blur(10px)', padding: '1rem', borderRadius: 'var(--radius-md)', border: '1px solid #6EE7B7' }}>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
              <span style={{ fontSize: '0.7rem', fontWeight: 700, color: '#6EE7B7' }}>TAHAP 3 (HARAPAN)</span>
              <GraduationCap size={16} color="#6EE7B7" />
            </div>
            <div style={{ fontSize: '1.5rem', fontWeight: 900, marginTop: '0.35rem', color: '#6EE7B7' }}>3 Top Harapan</div>
            <div style={{ fontSize: '0.8125rem', fontWeight: 700, marginTop: '0.15rem' }}>Penilaian Dosen & Juri</div>
            <p style={{ fontSize: '0.7rem', color: '#D1FAE5', marginTop: '0.25rem', lineHeight: 1.4 }}>
              3 karya pilihan terbaik dosen penguji UI & ITB untuk potensi implementasi.
            </p>
          </div>

        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid-4">
        <StatCard
          title="Total Proposal Penyisihan"
          value="364 Naskah"
          subtitle="192 Inovasi + 172 Kaizen"
          icon={Layers}
          color="blue"
        />
        <StatCard
          title="Finalis 16 Besar"
          value="16 Proposal"
          subtitle="8 Inovasi & 8 Kaizen Terpilih"
          icon={Sparkles}
          color="violet"
        />
        <StatCard
          title="Podium Juara Utama"
          value="3 Juara (1, 2, 3)"
          subtitle="Gold, Silver, Bronze Winner"
          icon={Trophy}
          color="amber"
        />
        <StatCard
          title="Juara Harapan Dosen"
          value="3 Juara Harapan"
          subtitle="Penilaian Dosen UI & ITB"
          icon={GraduationCap}
          color="emerald"
        />
      </div>

      {/* Tab Navigation */}
      <div style={{ display: 'flex', borderBottom: '1px solid var(--border-light)', gap: '1.5rem', overflowX: 'auto' }}>
        {[
          { id: 'podium', label: '🏆 Podium Juara (3 Top Utama + 3 Top Harapan)', icon: Trophy },
          { id: 'top16', label: '⚡ Tahap 16 Besar (8 Inovasi & 8 Kaizen)', icon: Sparkles },
          { id: 'preliminary', label: '📋 Babak Penyisihan (350+ Naskah)', icon: Layers },
          { id: 'jury', label: '👨‍🏫 Dewan Juri & Dosen Penilai', icon: Users },
          { id: 'schedule', label: '📅 Jadwal Sidang Presentasi', icon: Calendar }
        ].map(tab => {
          const isActive = activeTab === tab.id;
          const Icon = tab.icon;
          return (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                padding: '0.75rem 0.25rem',
                fontWeight: isActive ? 700 : 500,
                fontSize: '0.875rem',
                color: isActive ? 'var(--brand-blue)' : 'var(--text-secondary)',
                borderBottom: isActive ? '2px solid var(--brand-blue)' : '2px solid transparent',
                whiteSpace: 'nowrap',
                transition: 'all 0.15s'
              }}
            >
              <Icon size={16} />
              <span>{tab.label}</span>
            </button>
          );
        })}
      </div>

      {/* TAB 1: PODIUM PEMENANG (3 Top Juara Utama + 3 Top Juara Harapan Dosen/Juri) */}
      {activeTab === 'podium' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Section 1: 3 TOP JUARA UTAMA */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '1rem', flexWrap: 'wrap', gap: '0.5rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Trophy size={20} color="#D97706" />
                <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>3 Top Juara Utama IAKA 2026 (Podium Tertinggi)</h3>
              </div>
              <button
                onClick={handleExportTop16Excel}
                className="btn btn-secondary btn-sm"
                style={{ fontSize: '0.75rem' }}
              >
                <FileSpreadsheet size={13} color="#059669" />
                <span>Export Rekap Excel 16 Besar</span>
              </button>
            </div>

            <div className="grid-3">
              {/* Juara 1 */}
              <div className="card" style={{ borderTop: '4px solid #EAB308', backgroundColor: '#FEFCE8', display: 'flex', flexDirection: 'column', gap: '0.75rem', position: 'relative' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#854D0E', backgroundColor: '#FEF08A', padding: '0.25rem 0.6rem', borderRadius: 'var(--radius-xs)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    🥇 JUARA 1 (GOLD WINNER)
                  </span>
                  <span style={{ fontSize: '1.25rem', fontWeight: 900, color: '#A16207' }}>93.0</span>
                </div>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#713F12', lineHeight: 1.35 }}>
                  Kaizen Reduksi Limbah Tinta Intaglio melalui Sirkulasi Pemulihan Terkendali
                </h4>
                <div style={{ fontSize: '0.78125rem', color: '#854D0E' }}>
                  Kode: <strong>IAKA-2025-028</strong> • Kategori: <strong>Kaizen</strong>
                </div>
                <div style={{ fontSize: '0.75rem', color: '#A16207' }}>
                  Unit: <strong>Divisi Produksi Uang RI</strong> | Tim: <strong>Karawang Hijau (Eko Prasetyo)</strong>
                </div>
                <div style={{ backgroundColor: '#FEF9C3', padding: '0.5rem', borderRadius: '4px', fontSize: '0.725rem', color: '#713F12', marginTop: 'auto' }}>
                  💬 <em>"Payback period hanya 14 hari, efisiensi nyata reduksi limbah B3 tinta hingga Rp 1,2 M/tahun."</em>
                </div>
              </div>

              {/* Juara 2 */}
              <div className="card" style={{ borderTop: '4px solid #94A3B8', backgroundColor: '#F8FAFC', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#334155', backgroundColor: '#E2E8F0', padding: '0.25rem 0.6rem', borderRadius: 'var(--radius-xs)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    🥈 JUARA 2 (SILVER WINNER)
                  </span>
                  <span style={{ fontSize: '1.25rem', fontWeight: 900, color: '#475569' }}>92.4</span>
                </div>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#1E293B', lineHeight: 1.35 }}>
                  Implementasi Sistem Otomasi Inspeksi Visual Uang Kertas Berbasis AI
                </h4>
                <div style={{ fontSize: '0.78125rem', color: '#475569' }}>
                  Kode: <strong>IAKA-2026-001</strong> • Kategori: <strong>Inovasi Proses</strong>
                </div>
                <div style={{ fontSize: '0.75rem', color: '#64748B' }}>
                  Unit: <strong>Divisi Produksi Uang RI</strong> | Tim: <strong>Visionary Peruri (Andi Pratama)</strong>
                </div>
                <div style={{ backgroundColor: '#F1F5F9', padding: '0.5rem', borderRadius: '4px', fontSize: '0.725rem', color: '#334155', marginTop: 'auto' }}>
                  💬 <em>"Akurasi deep learning 99.8% pada kecepatan 2.500 bilyet/menit, siap full deployment."</em>
                </div>
              </div>

              {/* Juara 3 */}
              <div className="card" style={{ borderTop: '4px solid #D97706', backgroundColor: '#FFFBEB', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#9A3412', backgroundColor: '#FFEDD5', padding: '0.25rem 0.6rem', borderRadius: 'var(--radius-xs)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    🥉 JUARA 3 (BRONZE WINNER)
                  </span>
                  <span style={{ fontSize: '1.25rem', fontWeight: 900, color: '#C2410C' }}>91.8</span>
                </div>
                <h4 style={{ fontSize: '1.05rem', fontWeight: 800, color: '#7C2D12', lineHeight: 1.35 }}>
                  Smart Micro-Hologram Interlock System untuk Pengamanan Dokumen Sekuriti
                </h4>
                <div style={{ fontSize: '0.78125rem', color: '#9A3412' }}>
                  Kode: <strong>IAKA-2025-012</strong> • Kategori: <strong>Inovasi Produk</strong>
                </div>
                <div style={{ fontSize: '0.75rem', color: '#C2410C' }}>
                  Unit: <strong>Divisi R&D Produk Sekuriti</strong> | Tim: <strong>Sekuriti Cerdas (Dian Permata)</strong>
                </div>
                <div style={{ backgroundColor: '#FEF3C7', padding: '0.5rem', borderRadius: '4px', fontSize: '0.725rem', color: '#78350F', marginTop: 'auto' }}>
                  💬 <em>"Fitur anti-counterfeiting level internasional, membuka pasar ekspor cetak paspor dan sertifikat."</em>
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: 3 TOP JUARA HARAPAN (Penilaian Dosen & Juri) */}
          <div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '1rem' }}>
              <GraduationCap size={20} color="#059669" />
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>3 Top Juara Harapan (Penilaian Tim Dosen Penguji & Akademisi)</h3>
            </div>

            <div className="grid-3">
              {/* Juara Harapan 1 */}
              <div className="card" style={{ borderTop: '4px solid #10B981', backgroundColor: '#ECFDF5', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#065F46', backgroundColor: '#D1FAE5', padding: '0.25rem 0.6rem', borderRadius: 'var(--radius-xs)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    🎖️ JUARA HARAPAN 1
                  </span>
                  <span style={{ fontSize: '1.25rem', fontWeight: 900, color: '#047857' }}>90.5</span>
                </div>
                <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#064E3B', lineHeight: 1.35 }}>
                  Optimasi Parameter Reaksi pada Proses Produksi Kertas Security
                </h4>
                <div style={{ fontSize: '0.78125rem', color: '#047857' }}>
                  Kode: <strong>IAKA-2024-045</strong> • <strong>Kaizen</strong>
                </div>
                <div style={{ fontSize: '0.75rem', color: '#065F46' }}>
                  Penilai: <strong>Dr. Eng. Ratna Puspitasari (Dosen UI)</strong>
                </div>
                <div style={{ backgroundColor: '#D1FAE5', padding: '0.5rem', borderRadius: '4px', fontSize: '0.725rem', color: '#064E3B', marginTop: 'auto' }}>
                  🎓 <em>"Metodologi analisa kimia sangat solid dan meningkatkan yield pulp kertas hingga 98.4%."</em>
                </div>
              </div>

              {/* Juara Harapan 2 */}
              <div className="card" style={{ borderTop: '4px solid #0284C7', backgroundColor: '#F0F9FF', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#075985', backgroundColor: '#E0F2FE', padding: '0.25rem 0.6rem', borderRadius: 'var(--radius-xs)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    🎖️ JUARA HARAPAN 2
                  </span>
                  <span style={{ fontSize: '1.25rem', fontWeight: 900, color: '#0284C7' }}>89.6</span>
                </div>
                <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#0C4A6E', lineHeight: 1.35 }}>
                  Platform Otomasi Meterai Elektronik API Gateway Terpadu Smart Throttling
                </h4>
                <div style={{ fontSize: '0.78125rem', color: '#0284C7' }}>
                  Kode: <strong>IAKA-2026-004</strong> • <strong>Inovasi Bisnis Digital</strong>
                </div>
                <div style={{ fontSize: '0.75rem', color: '#075985' }}>
                  Penilai: <strong>Prof. Dr. Ing. Satria Pratama (Dosen ITB)</strong>
                </div>
                <div style={{ backgroundColor: '#E0F2FE', padding: '0.5rem', borderRadius: '4px', fontSize: '0.725rem', color: '#0C4A6E', marginTop: 'auto' }}>
                  🎓 <em>"Arsitektur distributed rate-limiting menjamin SLA 99.99% transaksi e-meterai skala nasional."</em>
                </div>
              </div>

              {/* Juara Harapan 3 */}
              <div className="card" style={{ borderTop: '4px solid #8B5CF6', backgroundColor: '#F5F3FF', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                  <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#5B21B6', backgroundColor: '#EDE9FE', padding: '0.25rem 0.6rem', borderRadius: 'var(--radius-xs)', display: 'flex', alignItems: 'center', gap: '0.3rem' }}>
                    🎖️ JUARA HARAPAN 3
                  </span>
                  <span style={{ fontSize: '1.25rem', fontWeight: 900, color: '#7C3AED' }}>89.2</span>
                </div>
                <h4 style={{ fontSize: '1rem', fontWeight: 800, color: '#4C1D95', lineHeight: 1.35 }}>
                  Penghematan Energi Listrik pada Sistem HVAC Chiller Gedung PERURI
                </h4>
                <div style={{ fontSize: '0.78125rem', color: '#7C3AED' }}>
                  Kode: <strong>IAKA-2023-018</strong> • <strong>Kaizen</strong>
                </div>
                <div style={{ fontSize: '0.75rem', color: '#5B21B6' }}>
                  Penilai: <strong>Dr. Ir. Hendro Wicaksono (Ketua Juri)</strong>
                </div>
                <div style={{ backgroundColor: '#EDE9FE', padding: '0.5rem', borderRadius: '4px', fontSize: '0.725rem', color: '#4C1D95', marginTop: 'auto' }}>
                  🎓 <em>"Optimalisasi occupancy controller sukses menghemat konsumsi daya pendingin hingga 22%."</em>
                </div>
              </div>
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: TAHAP 16 BESAR (8 Inovasi & 8 Kaizen) */}
      {activeTab === 'top16' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          {/* Filter & Export Bar 16 Besar */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
            <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
              <button
                onClick={() => setTop16CategoryFilter('ALL')}
                className={top16CategoryFilter === 'ALL' ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm'}
              >
                Semua 16 Besar Finalis ({top16Combined.length})
              </button>
              <button
                onClick={() => setTop16CategoryFilter('Inovasi')}
                className={top16CategoryFilter === 'Inovasi' ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm'}
              >
                🚀 8 Besar Kategori Inovasi ({top8Inovasi.length})
              </button>
              <button
                onClick={() => setTop16CategoryFilter('Kaizen')}
                className={top16CategoryFilter === 'Kaizen' ? 'btn btn-primary btn-sm' : 'btn btn-outline btn-sm'}
              >
                ⚙️ 8 Besar Kategori Kaizen ({top8Kaizen.length})
              </button>
            </div>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <button
                onClick={handleExportTop16Excel}
                className="btn btn-secondary btn-sm"
                style={{ fontSize: '0.75rem' }}
              >
                <Download size={13} color="var(--brand-blue)" />
                <span>Export Excel 16 Besar</span>
              </button>
              <span style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                Passing Grade Cutoff: <strong>≥ 85.0</strong>
              </span>
            </div>
          </div>

          {/* Table 16 Besar */}
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th style={{ width: '60px' }}>Rank</th>
                  <th>Kode & Judul Proposal</th>
                  <th>Kategori Lomba</th>
                  <th>Unit Pengusul</th>
                  <th>Tim Inovator</th>
                  <th>Nilai Agregat Juri & Dosen</th>
                  <th>Status Tahap</th>
                  <th style={{ textAlign: 'right' }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredTop16.map((item, idx) => (
                  <tr key={item.id}>
                    <td>
                      <div style={{
                        width: '28px',
                        height: '28px',
                        borderRadius: '50%',
                        backgroundColor: idx < 3 ? '#FEF08A' : idx < 6 ? '#D1FAE5' : '#EFF6FF',
                        color: idx < 3 ? '#854D0E' : idx < 6 ? '#065F46' : '#1E40AF',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 800,
                        fontSize: '0.75rem'
                      }}>
                        {idx + 1}
                      </div>
                    </td>
                    <td style={{ maxWidth: '320px' }}>
                      <div style={{ fontWeight: 700, color: 'var(--text-primary)', lineHeight: 1.35 }}>
                        {item.judul}
                      </div>
                      <div style={{ fontSize: '0.725rem', color: 'var(--brand-blue)', fontWeight: 600, marginTop: '0.15rem' }}>
                        {item.kode} • Tahun {item.tahun}
                      </div>
                    </td>
                    <td>
                      <span className={item.isKaizen ? "badge badge-success" : "badge badge-purple"}>
                        {item.isKaizen ? '⚙️ Kaizen' : '🚀 Inovasi'}
                      </span>
                    </td>
                    <td><div style={{ fontSize: '0.8125rem' }}>{item.unitPengusul}</div></td>
                    <td><div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>{item.inovator}</div></td>
                    <td>
                      <div style={{ fontSize: '1.15rem', fontWeight: 800, color: 'var(--brand-blue)', fontFamily: 'var(--font-heading)' }}>
                        {item.aggregateScore.toFixed(1)}
                      </div>
                    </td>
                    <td><StatusBadge status={item.statusLomba} /></td>
                    <td style={{ textAlign: 'right' }}>
                      {isAdminPSP ? (
                        <button
                          onClick={() => handleOpenScoring(item)}
                          className="btn btn-outline btn-sm"
                          title="Lihat Rekapitulasi Nilai Juri (Read Only)"
                        >
                          <Eye size={13} color="var(--brand-blue)" />
                          <span>Lihat Nilai</span>
                        </button>
                      ) : (
                        <button
                          onClick={() => handleOpenScoring(item)}
                          className="btn btn-primary btn-sm"
                          title="Input Lembar Nilai Rubric"
                        >
                          <Edit3 size={13} />
                          <span>Scoring Juri</span>
                        </button>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

        </div>
      )}

      {/* TAB 3: BABAK PENYISIHAN (350+ PROPOSAL) */}
      {activeTab === 'preliminary' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          <div className="card" style={{ padding: '1rem', display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: '#F8FAFC', padding: '0.45rem 0.85rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-medium)', flex: 1, minWidth: '260px' }}>
              <Search size={16} color="var(--text-muted)" />
              <input
                type="text"
                placeholder="Cari proposal dari 350+ berkas penyisihan..."
                value={preliminarySearch}
                onChange={(e) => setPreliminarySearch(e.target.value)}
                style={{ border: 'none', background: 'transparent', outline: 'none', width: '100%', fontSize: '0.8125rem' }}
              />
            </div>

            <div style={{ display: 'flex', gap: '0.5rem', alignItems: 'center', flexWrap: 'wrap' }}>
              <select
                value={preliminaryCategoryFilter}
                onChange={(e) => setPreliminaryCategoryFilter(e.target.value)}
                className="form-control"
                style={{ padding: '0.45rem 0.75rem', fontSize: '0.8125rem', width: 'auto' }}
              >
                <option value="ALL">Semua Kategori (364 Terdaftar)</option>
                <option value="Inovasi">Kategori Inovasi (192 Naskah)</option>
                <option value="Kaizen">Kategori Kaizen (172 Naskah)</option>
              </select>

              <button
                onClick={handleExportPreliminaryExcel}
                className="btn btn-secondary btn-sm"
                style={{ fontSize: '0.75rem' }}
              >
                <FileSpreadsheet size={14} color="#059669" />
                <span>Export Excel Penyisihan</span>
              </button>
            </div>
          </div>

          {/* Table Preliminary */}
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Kode Proposal</th>
                  <th>Judul Naskah Inovasi / Kaizen</th>
                  <th>Kategori</th>
                  <th>Unit Pengusul</th>
                  <th>Kelengkapan Berkas</th>
                  <th>Skor Desk Evaluation</th>
                  <th>Status Seleksi</th>
                  <th style={{ textAlign: 'right' }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredPreliminary.map((item, idx) => {
                  const isLolos16 = idx < 16;
                  return (
                    <tr key={item.id}>
                      <td><span style={{ fontWeight: 700, color: 'var(--brand-blue)' }}>{item.kode}</span></td>
                      <td style={{ maxWidth: '320px' }}>
                        <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{item.judul}</div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{item.inovator}</div>
                      </td>
                      <td>
                        <span className={item.isKaizen ? "badge badge-success" : "badge badge-purple"}>
                          {item.isKaizen ? 'Kaizen' : 'Inovasi'}
                        </span>
                      </td>
                      <td>{item.unitPengusul}</td>
                      <td>
                        <span style={{ color: '#10B981', fontWeight: 700, fontSize: '0.75rem' }}>
                          ✓ 100% Lengkap (3 Berkas)
                        </span>
                      </td>
                      <td>
                        <strong style={{ fontSize: '0.95rem', color: isLolos16 ? '#059669' : '#64748B' }}>
                          {item.aggregateScore.toFixed(1)}
                        </strong>
                      </td>
                      <td>
                        {isLolos16 ? (
                          <span className="badge badge-purple" style={{ fontSize: '0.7rem' }}>
                            ⭐ Lolos 16 Besar
                          </span>
                        ) : (
                          <span className="badge badge-neutral" style={{ fontSize: '0.7rem' }}>
                            Babak Penyisihan
                          </span>
                        )}
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        {isAdminPSP ? (
                          <button
                            onClick={() => handleOpenScoring(item)}
                            className="btn btn-outline btn-sm"
                            title="Lihat Detail Nilai Desk Evaluation"
                          >
                            <Eye size={12} color="var(--brand-blue)" />
                            <span>Lihat</span>
                          </button>
                        ) : (
                          <button
                            onClick={() => handleOpenScoring(item)}
                            className="btn btn-primary btn-sm"
                            title="Input / Koreksi Nilai Desk Evaluation"
                          >
                            <Edit3 size={12} />
                            <span>Nilai</span>
                          </button>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

        </div>
      )}

      {/* TAB 4: DEWAN JURI & TIM DOSEN PENILAI */}
      {activeTab === 'jury' && (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-light)' }}>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 700 }}>Dewan Juri Internal PERURI & Tim Dosen Penguji Eksternal</h3>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
              Kolaborasi penilai profesional internal PERURI bersama Guru Besar & Dosen Independen (ITB & UI) untuk objektivitas seleksi.
            </p>
          </div>

          <div className="table-container" style={{ border: 'none' }}>
            <table className="table">
              <thead>
                <tr>
                  <th>ID Juri / Dosen</th>
                  <th>Nama Lengkap & Gelar</th>
                  <th>Instansi / Universitas</th>
                  <th>Peran Penilaian</th>
                  <th>Kategori Penilai</th>
                  <th>Status Penugasan</th>
                </tr>
              </thead>
              <tbody>
                {juryAndDosenMembers.map(j => (
                  <tr key={j.id}>
                    <td><span style={{ fontWeight: 700, color: 'var(--brand-blue)' }}>{j.id}</span></td>
                    <td><strong>{j.nama}</strong></td>
                    <td><div style={{ fontSize: '0.8125rem' }}>{j.instansi}</div></td>
                    <td><span className="badge badge-purple">{j.role}</span></td>
                    <td>
                      <span className={j.type === 'Dosen Eksternal' ? "badge badge-success" : "badge badge-info"}>
                        {j.type === 'Dosen Eksternal' ? '🎓 Dosen Penguji Eksternal' : '🏢 Juri Internal PERURI'}
                      </span>
                    </td>
                    <td>
                      <span style={{ color: '#10B981', fontSize: '0.75rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.25rem' }}>
                        <CheckCircle2 size={13} /> {j.assignedCount} Proposal Ditugaskan
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* TAB 5: JADWAL SIDANG PRESENTASI 16 BESAR */}
      {activeTab === 'schedule' && (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-light)' }}>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 700 }}>Jadwal Sidang Presentasi Tatap Muka 16 Besar Finalis</h3>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
              Setiap sesi presentasi berdurasi 15 menit pemaparan karya dan 15 menit tanya jawab penguji Dosen & Dewan Juri.
            </p>
          </div>

          <div style={{ padding: '1.5rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {schedules16.map(sch => (
              <div
                key={sch.id}
                style={{
                  backgroundColor: '#F8FAFC',
                  borderRadius: 'var(--radius-md)',
                  padding: '1.25rem',
                  border: '1px solid var(--border-light)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '1rem',
                  flexWrap: 'wrap'
                }}
              >
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.35rem' }}>
                    <span className={sch.track === 'Kaizen' ? "badge badge-success" : "badge badge-purple"}>
                      {sch.track === 'Kaizen' ? '⚙️ Jalur Kaizen' : '🚀 Jalur Inovasi'}
                    </span>
                    <span style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-muted)' }}>{sch.id} • {sch.kode}</span>
                  </div>
                  <h4 style={{ fontSize: '1rem', fontWeight: 700, color: 'var(--text-primary)' }}>{sch.judul}</h4>
                  <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                    Presenter: <strong>{sch.presenter}</strong> | Penguji: <span style={{ color: 'var(--brand-blue)', fontWeight: 600 }}>{sch.penguji}</span>
                  </div>
                </div>

                <div style={{ textAlign: 'right', fontSize: '0.8125rem', color: 'var(--text-secondary)' }}>
                  <div style={{ fontWeight: 700, color: 'var(--brand-blue)' }}>{sch.waktu}</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>{sch.room}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Modal Input/View Rubric Scoring (5 Kriteria) */}
      {scoringModalProposal && (
        <Modal
          isOpen={!!scoringModalProposal}
          onClose={() => setScoringModalProposal(null)}
          title={isAdminPSP ? `Rekapitulasi Nilai Sidang Juri & Dosen: ${scoringModalProposal.kode}` : `Lembar Penilaian Sidang Pleno: ${scoringModalProposal.kode}`}
          maxWidth="700px"
          footer={
            isAdminPSP ? (
              <button onClick={() => setScoringModalProposal(null)} className="btn btn-secondary btn-sm">
                Tutup
              </button>
            ) : (
              <>
                <button onClick={() => setScoringModalProposal(null)} className="btn btn-secondary btn-sm">Batal</button>
                <button onClick={handleSaveScore} className="btn btn-primary btn-sm">
                  <Lock size={14} />
                  <span>Simpan & Kunci Skor Sidang</span>
                </button>
              </>
            )
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', fontSize: '0.8125rem' }}>
            
            {/* Warning if Admin PSP (Koordinator) */}
            {isAdminPSP && (
              <div style={{
                backgroundColor: '#FEF3C7',
                border: '1px solid #FDE68A',
                padding: '0.75rem 1rem',
                borderRadius: 'var(--radius-sm)',
                color: '#92400E',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.6rem'
              }}>
                <Lock size={18} color="#D97706" style={{ marginTop: '2px', flexShrink: 0 }} />
                <div style={{ lineHeight: 1.5 }}>
                  <strong>Akses Nilai Terkunci (Admin PSP / Koordinator):</strong>
                  <div>Penginputan dan pengubahan nilai rubric hanya berwenang dilakukan secara independen oleh <strong>Dewan Juri dan Tim Dosen Penilai</strong>. Admin PSP bertindak sebagai koordinator untuk memantau rekapitulasi dan mengunduh laporan Excel.</div>
                </div>
              </div>
            )}

            <div style={{ backgroundColor: '#F8FAFC', padding: '0.85rem', borderRadius: 'var(--radius-sm)' }}>
              <div style={{ fontWeight: 700, fontSize: '0.9375rem' }}>{scoringModalProposal.judul}</div>
              <div style={{ color: 'var(--text-muted)', marginTop: '0.2rem' }}>Unit: {scoringModalProposal.unitPengusul} | Inovator: {scoringModalProposal.inovator}</div>
            </div>

            {/* Rubric Sliders / Visual Score Display */}
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.85rem' }}>
              {rubricCriteriaList.map(crit => (
                <div key={crit.id} style={{ backgroundColor: '#FFFFFF', padding: '0.85rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }}>
                  <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                    <label style={{ fontWeight: 700 }}>{crit.nama} (Bobot {crit.bobot}%)</label>
                    <span style={{ fontSize: '1.125rem', fontWeight: 800, color: 'var(--brand-blue)' }}>
                      {rubricScores[crit.id] || 85} / 100
                    </span>
                  </div>

                  {!isAdminPSP ? (
                    <input
                      type="range"
                      min="50"
                      max="100"
                      step="1"
                      value={rubricScores[crit.id] || 85}
                      onChange={(e) => setRubricScores({ ...rubricScores, [crit.id]: parseInt(e.target.value) })}
                      style={{ width: '100%', cursor: 'pointer' }}
                    />
                  ) : (
                    <div style={{ width: '100%', height: '8px', backgroundColor: '#E2E8F0', borderRadius: '4px', overflow: 'hidden', margin: '0.4rem 0' }}>
                      <div style={{ width: `${rubricScores[crit.id] || 85}%`, height: '100%', backgroundColor: 'var(--brand-blue)' }} />
                    </div>
                  )}

                  <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.25rem' }}>{crit.deskripsi}</div>
                </div>
              ))}
            </div>

            {/* Calculated Weighted Score */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: 'var(--brand-blue-light)', padding: '0.85rem 1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--brand-blue)' }}>
              <span style={{ fontWeight: 700, color: 'var(--brand-blue)' }}>Nilai Agregat Tertimbang Sidang Juri & Dosen:</span>
              <span style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--brand-blue)', fontFamily: 'var(--font-heading)' }}>
                {(
                  (rubricScores.C1 || 0) * 0.25 +
                  (rubricScores.C2 || 0) * 0.30 +
                  (rubricScores.C3 || 0) * 0.20 +
                  (rubricScores.C4 || 0) * 0.15 +
                  (rubricScores.C5 || 0) * 0.10
                ).toFixed(1)} / 100
              </span>
            </div>

            {/* Jury & Dosen Comment */}
            <div className="form-group">
              <label className="form-label">Catatan & Masukan Dewan Juri / Dosen Penguji</label>
              {!isAdminPSP ? (
                <textarea
                  className="form-control"
                  rows={3}
                  placeholder="Berikan ulasan kekuatan metodologi, aspek kebaruan, kelayakan implementasi, dan catatan presentasi..."
                  value={juryComment}
                  onChange={(e) => setJuryComment(e.target.value)}
                />
              ) : (
                <div style={{ backgroundColor: '#F8FAFC', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)', color: 'var(--text-secondary)', fontStyle: juryComment ? 'normal' : 'italic' }}>
                  {juryComment || 'Belum ada catatan tambahan dari dewan juri.'}
                </div>
              )}
            </div>
          </div>
        </Modal>
      )}

      {/* Modal Penetapan 6 Pemenang Resmi (3 Top Juara Utama + 3 Top Juara Harapan) */}
      {winnerModal && (
        <Modal
          isOpen={winnerModal}
          onClose={() => setWinnerModal(false)}
          title="Sidang Pleno: Penetapan 3 Top Juara Utama & 3 Top Juara Harapan"
          maxWidth="750px"
          footer={
            <>
              <button onClick={() => setWinnerModal(false)} className="btn btn-secondary btn-sm">Batal</button>
              <button onClick={handleFinalizeWinnersSubmit} className="btn btn-violet btn-sm">
                <Sparkles size={14} />
                <span>Sah & Terbitkan SK Pemenang Resmi</span>
              </button>
            </>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', fontSize: '0.8125rem' }}>
            <div style={{ backgroundColor: '#FEF3C7', padding: '0.85rem', borderRadius: 'var(--radius-sm)', border: '1px solid #FDE68A', color: '#92400E', lineHeight: 1.5 }}>
              <strong>Perhatian Sidang Pleno Bersama Dewan Juri & Dosen:</strong> Penetapan ini akan mengunci 3 Juara Utama dan 3 Juara Harapan dari 16 Besar Finalis serta mempublikasikannya ke seluruh portal PERURI.
            </div>

            {/* 3 TOP JUARA UTAMA */}
            <div style={{ backgroundColor: '#FEFCE8', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid #FEF08A', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <strong style={{ color: '#854D0E', fontSize: '0.875rem' }}>🏆 3 Top Juara Utama (Podium Tertinggi)</strong>
              
              <div className="form-group">
                <label className="form-label" style={{ color: '#854D0E', fontWeight: 800 }}>🥇 Juara 1 (Gold Winner)</label>
                <select
                  className="form-control"
                  value={selectedWinners.gold}
                  onChange={(e) => setSelectedWinners({ ...selectedWinners, gold: e.target.value })}
                >
                  {top16Combined.map(p => (
                    <option key={p.id} value={p.id}>{p.kode} — {p.judul.substring(0, 50)}... ({p.aggregateScore})</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" style={{ color: '#334155', fontWeight: 800 }}>🥈 Juara 2 (Silver Winner)</label>
                <select
                  className="form-control"
                  value={selectedWinners.silver}
                  onChange={(e) => setSelectedWinners({ ...selectedWinners, silver: e.target.value })}
                >
                  {top16Combined.map(p => (
                    <option key={p.id} value={p.id}>{p.kode} — {p.judul.substring(0, 50)}... ({p.aggregateScore})</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" style={{ color: '#9A3412', fontWeight: 800 }}>🥉 Juara 3 (Bronze Winner)</label>
                <select
                  className="form-control"
                  value={selectedWinners.bronze}
                  onChange={(e) => setSelectedWinners({ ...selectedWinners, bronze: e.target.value })}
                >
                  {top16Combined.map(p => (
                    <option key={p.id} value={p.id}>{p.kode} — {p.judul.substring(0, 50)}... ({p.aggregateScore})</option>
                  ))}
                </select>
              </div>
            </div>

            {/* 3 TOP JUARA HARAPAN */}
            <div style={{ backgroundColor: '#ECFDF5', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid #A7F3D0', display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              <strong style={{ color: '#065F46', fontSize: '0.875rem' }}>🎓 3 Top Juara Harapan (Penilaian Dosen UI, ITB, & Dewan Juri)</strong>

              <div className="form-group">
                <label className="form-label" style={{ color: '#065F46', fontWeight: 800 }}>🎖️ Juara Harapan 1 (Penilaian Dosen UI)</label>
                <select
                  className="form-control"
                  value={selectedWinners.harapan1}
                  onChange={(e) => setSelectedWinners({ ...selectedWinners, harapan1: e.target.value })}
                >
                  {top16Combined.map(p => (
                    <option key={p.id} value={p.id}>{p.kode} — {p.judul.substring(0, 50)}... ({p.aggregateScore})</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" style={{ color: '#075985', fontWeight: 800 }}>🎖️ Juara Harapan 2 (Penilaian Dosen ITB)</label>
                <select
                  className="form-control"
                  value={selectedWinners.harapan2}
                  onChange={(e) => setSelectedWinners({ ...selectedWinners, harapan2: e.target.value })}
                >
                  {top16Combined.map(p => (
                    <option key={p.id} value={p.id}>{p.kode} — {p.judul.substring(0, 50)}... ({p.aggregateScore})</option>
                  ))}
                </select>
              </div>

              <div className="form-group">
                <label className="form-label" style={{ color: '#5B21B6', fontWeight: 800 }}>🎖️ Juara Harapan 3 (Penilaian Dewan Juri)</label>
                <select
                  className="form-control"
                  value={selectedWinners.harapan3}
                  onChange={(e) => setSelectedWinners({ ...selectedWinners, harapan3: e.target.value })}
                >
                  {top16Combined.map(p => (
                    <option key={p.id} value={p.id}>{p.kode} — {p.judul.substring(0, 50)}... ({p.aggregateScore})</option>
                  ))}
                </select>
              </div>
            </div>

          </div>
        </Modal>
      )}

    </div>
  );
};
