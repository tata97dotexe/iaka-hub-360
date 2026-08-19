import React, { useState, useEffect, useRef } from 'react';
import { 
  X, 
  ShieldAlert, 
  ShieldCheck, 
  ChevronLeft, 
  ChevronRight, 
  ZoomIn, 
  ZoomOut, 
  Lock, 
  Eye, 
  FileText,
  AlertTriangle,
  Layers,
  Sparkles
} from 'lucide-react';

export const ProtectedDocumentViewer = ({ isOpen, onClose, proposal, file }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [zoomLevel, setZoomLevel] = useState(100);
  const [isBlanked, setIsBlanked] = useState(false);
  const [blankReason, setBlankReason] = useState('');
  const timeoutRef = useRef(null);

  // Realistic simulated pages for PERURI proposal documents
  const documentPages = [
    {
      page: 1,
      title: "Halaman Sampul & Lembar Pengesahan",
      header: "PERUM PERCETAKAN UANG REPUBLIK INDONESIA",
      subHeader: "PROGRAM INNOVATION & KAIZEN AWARD (IAKA) 2026",
      content: (
        <div style={{ textAlign: 'center', display: 'flex', flexDirection: 'column', gap: '1.5rem', padding: '2rem 1rem' }}>
          <div style={{ borderBottom: '2px solid #0A192F', paddingBottom: '1rem' }}>
            <div style={{ fontSize: '0.875rem', fontWeight: 800, color: '#0A192F', letterSpacing: '0.1em' }}>
              REPOSITORI RESMI INOVASI & KAIZEN PERURI
            </div>
            <div style={{ fontSize: '0.75rem', color: '#64748B', marginTop: '0.2rem' }}>
              KLASIFIKASI: DOKUMEN INTERNAL TERPROTEKSI HAK CIPTA
            </div>
          </div>

          <div style={{ margin: '1.5rem 0' }}>
            <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: '#0A192F', lineHeight: 1.4 }}>
              {proposal?.judul || "Implementasi Sistem Otomasi Inspeksi Visual Uang Kertas Berbasis AI"}
            </h2>
            <div style={{ fontSize: '0.875rem', color: '#0052CC', fontWeight: 700, marginTop: '0.5rem' }}>
              Kode Naskah: {proposal?.kode || "IAKA-2026-001"} • Periode {proposal?.tahun || 2026}
            </div>
          </div>

          <div style={{ backgroundColor: '#F8FAFC', padding: '1.25rem', borderRadius: '8px', border: '1px solid #E2E8F0', textAlign: 'left', fontSize: '0.8125rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '140px 1fr', gap: '0.5rem', lineHeight: 1.6 }}>
              <strong>Unit Pengusul:</strong> <span>{proposal?.unitPengusul || "Divisi Produksi Uang RI"}</span>
              <strong>Tim Inovator:</strong> <span>{proposal?.inovator || "Tim Visionary Peruri"}</span>
              <strong>Tema / Kategori:</strong> <span>{proposal?.tema} ({proposal?.kategori})</span>
              <strong>Status Penilaian:</strong> <span>{proposal?.statusLomba || "Finalis Top 5"}</span>
            </div>
          </div>

          <div style={{ marginTop: '2rem', fontSize: '0.75rem', color: '#94A3B8', borderTop: '1px solid #E2E8F0', paddingTop: '1rem' }}>
            Hak Cipta Dilindungi Undang-Undang. Dilarang menggandakan, mendistribusikan, atau mengambil tangkapan layar (screenshot) tanpa izin tertulis Direksi PERURI.
          </div>
        </div>
      )
    },
    {
      page: 2,
      title: "Bab I: Latar Belakang Masalah & Metodologi",
      content: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', fontSize: '0.85rem', lineHeight: 1.7, color: '#334155' }}>
          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0A192F', borderBottom: '1px solid #E2E8F0', paddingBottom: '0.35rem', marginBottom: '0.5rem' }}>
              1.1 Latar Belakang & Identifikasi Masalah
            </h3>
            <p>
              {proposal?.masalah || "Proses inspeksi mutu cetak uang kertas konvensional sangat bergantung pada ketelitian visual operator sortir. Pada volume cetak tinggi (mencapai jutaan bilyet per shift), faktor kelelahan mata operator berpotensi meloloskan cacat mikro pada cetak intaglio dan register benang pengaman."}
            </p>
          </div>

          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0A192F', borderBottom: '1px solid #E2E8F0', paddingBottom: '0.35rem', marginBottom: '0.5rem' }}>
              1.2 Gagasan Inovasi & Ringkasan Solusi
            </h3>
            <p>
              {proposal?.ringkasan || "Inovasi ini mengintegrasikan kamera line-scan 8K dengan pencahayaan multi-spektral dan model neural network edge inference untuk mengklasifikasikan 14 jenis cacat cetak dalam waktu kurang dari 4 milidetik per lembar uang kertas."}
            </p>
          </div>

          <div style={{ backgroundColor: '#F1F5F9', padding: '1rem', borderRadius: '6px', borderLeft: '4px solid #0052CC' }}>
            <strong style={{ color: '#0A192F', display: 'block', marginBottom: '0.25rem' }}>Batasan Operasional:</strong>
            Solusi dirancang agar kompatibel dengan sistem konveyor mesin sortir KBA-NotaSys tanpa merusak integritas mekanik mesin eksisting.
          </div>
        </div>
      )
    },
    {
      page: 3,
      title: "Bab II: Analisis Manfaat, Biaya (ROI) & Replikasi",
      content: (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', fontSize: '0.85rem', lineHeight: 1.7, color: '#334155' }}>
          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0A192F', borderBottom: '1px solid #E2E8F0', paddingBottom: '0.35rem', marginBottom: '0.5rem' }}>
              2.1 Analisis Dampak & Manfaat Finansial
            </h3>
            <p>
              {proposal?.manfaat || "Peningkatan kecepatan sortir dari 1.200 bilyet/menit menjadi 2.500 bilyet/menit, menekan rasio customer complaint hingga 0.001%, dan menghasilkan efisiensi biaya operasional sortir sebesar Rp 1,85 Miliar per tahun."}
            </p>
          </div>

          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0A192F', borderBottom: '1px solid #E2E8F0', paddingBottom: '0.35rem', marginBottom: '0.5rem' }}>
              2.2 Perhitungan Cost-Benefit (Payback Period)
            </h3>
            <div style={{ backgroundColor: '#ECFDF5', padding: '1rem', borderRadius: '6px', border: '1px solid #A7F3D0', color: '#065F46' }}>
              <div style={{ fontWeight: 700, fontSize: '0.9rem', marginBottom: '0.35rem' }}>
                Ringkasan Investasi vs Pengembalian:
              </div>
              <p style={{ margin: 0, fontSize: '0.8125rem' }}>
                {proposal?.costBenefit || "Investasi Perangkat & Rig Sensor: Rp 450 Juta | Estimasi Penghematan Tahunan: Rp 1,85 Miliar (ROI 311% dalam 12 bulan pertama)."}
              </p>
            </div>
          </div>

          <div>
            <h3 style={{ fontSize: '1rem', fontWeight: 800, color: '#0A192F', borderBottom: '1px solid #E2E8F0', paddingBottom: '0.35rem', marginBottom: '0.5rem' }}>
              2.3 Rekomendasi Replikasi Lintas Divisi
            </h3>
            <p>
              Modul visual inspection dapat diadaptasi untuk pemeriksaan cetak dokumen sekuriti tinggi lainnya seperti paspor biometrik, pita cukai tembakau/MMEA, dan sertifikat tanah elektronik.
            </p>
          </div>
        </div>
      )
    }
  ];

  // Anti-Screenshot & Screen Capture Detection
  useEffect(() => {
    if (!isOpen) return;

    // Trigger blanking
    const triggerBlankScreen = (reason) => {
      setIsBlanked(true);
      setBlankReason(reason);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => {
        setIsBlanked(false);
      }, 4000);
    };

    // 1. Detect PrintScreen, Windows+Shift+S, Ctrl+P, F12, Ctrl+Shift+I, etc.
    const handleKeyDown = (e) => {
      if (
        e.key === 'PrintScreen' || 
        e.keyCode === 44 || 
        (e.ctrlKey && e.key === 'p') || 
        (e.ctrlKey && e.key === 'P') ||
        (e.ctrlKey && e.shiftKey && (e.key === 'S' || e.key === 's' || e.key === 'I' || e.key === 'i')) ||
        (e.metaKey && e.shiftKey && (e.key === '4' || e.key === '3' || e.key === 's' || e.key === 'S'))
      ) {
        e.preventDefault();
        try {
          if (navigator.clipboard) {
            navigator.clipboard.writeText('DOKUMEN DILINDUNGI HAK CIPTA PERURI — TANGKAPAN LAYAR DINONAKTIFKAN');
          }
        } catch (err) {
          // ignore clipboard permission
        }
        triggerBlankScreen('Tangkapan Layar (PrintScreen / Snipping) Terdeteksi! Layar otomatis dikosongkan.');
      }
    };

    const handleKeyUp = (e) => {
      if (e.key === 'PrintScreen' || e.keyCode === 44) {
        triggerBlankScreen('Peringatan: Hak Cipta PERURI Melarang Tangkapan Layar!');
      }
    };

    // 2. Detect Focus Loss / Window Blur (e.g. When Snipping Tool overlay or screenshot app is activated)
    const handleWindowBlur = () => {
      triggerBlankScreen('Jendela kehilangan fokus (Aplikasi Capture Terdeteksi). Konten disamarkan.');
    };

    const handleVisibilityChange = () => {
      if (document.hidden) {
        setIsBlanked(true);
        setBlankReason('Halaman Tidak Aktif');
      } else {
        setTimeout(() => setIsBlanked(false), 800);
      }
    };

    window.addEventListener('keydown', handleKeyDown, true);
    window.addEventListener('keyup', handleKeyUp, true);
    window.addEventListener('blur', handleWindowBlur);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      window.removeEventListener('keydown', handleKeyDown, true);
      window.removeEventListener('keyup', handleKeyUp, true);
      window.removeEventListener('blur', handleWindowBlur);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const activePageData = documentPages[currentPage - 1] || documentPages[0];

  return (
    <div 
      className="modal-overlay" 
      onClick={onClose}
      onContextMenu={(e) => e.preventDefault()}
      style={{
        zIndex: 2000,
        backgroundColor: 'rgba(10, 25, 47, 0.85)',
        backdropFilter: 'blur(8px)',
        userSelect: 'none',
        WebkitUserSelect: 'none'
      }}
    >
      <div 
        className="modal-content"
        onClick={(e) => e.stopPropagation()}
        style={{
          maxWidth: '920px',
          width: '95%',
          height: '92vh',
          display: 'flex',
          flexDirection: 'column',
          backgroundColor: '#0F172A',
          color: '#FFFFFF',
          borderRadius: 'var(--radius-lg)',
          overflow: 'hidden',
          boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.7)',
          border: '1px solid rgba(255, 255, 255, 0.15)',
          position: 'relative'
        }}
      >
        {/* Top Control Bar */}
        <div style={{
          padding: '0.85rem 1.5rem',
          backgroundColor: '#0A192F',
          borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          flexWrap: 'wrap',
          gap: '0.75rem'
        }}>
          {/* Document Title & Badge */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ width: '32px', height: '32px', borderRadius: '6px', backgroundColor: 'rgba(0, 82, 204, 0.3)', display: 'flex', alignItems: 'center', justifyContent: 'center', color: '#38BDF8' }}>
              <FileText size={18} />
            </div>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <span style={{ fontSize: '0.875rem', fontWeight: 800, color: '#FFFFFF' }}>
                  {file?.nama || proposal?.judul?.substring(0, 45) + "..."}
                </span>
                <span style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '0.25rem',
                  fontSize: '0.65rem',
                  fontWeight: 800,
                  backgroundColor: 'rgba(239, 68, 68, 0.2)',
                  color: '#F87171',
                  padding: '0.15rem 0.5rem',
                  borderRadius: '9999px',
                  border: '1px solid rgba(239, 68, 68, 0.4)'
                }}>
                  <Lock size={10} /> ANTI-SCREENSHOT AKTIF
                </span>
              </div>
              <div style={{ fontSize: '0.7rem', color: '#94A3B8' }}>
                {proposal?.kode} • Mode Baca Saja (Unduhan Dinonaktifkan Sesuai Kebijakan Hak Cipta)
              </div>
            </div>
          </div>

          {/* Controls: Zoom, Pagination, Close */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            {/* Zoom Controls */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.25rem', backgroundColor: 'rgba(255, 255, 255, 0.08)', padding: '0.2rem 0.4rem', borderRadius: '6px' }}>
              <button 
                onClick={() => setZoomLevel(prev => Math.max(75, prev - 10))}
                style={{ color: '#CBD5E1', padding: '0.25rem' }}
                title="Zoom Out"
              >
                <ZoomOut size={15} />
              </button>
              <span style={{ fontSize: '0.75rem', color: '#BAE6FD', minWidth: '40px', textAlign: 'center', fontWeight: 600 }}>
                {zoomLevel}%
              </span>
              <button 
                onClick={() => setZoomLevel(prev => Math.min(130, prev + 10))}
                style={{ color: '#CBD5E1', padding: '0.25rem' }}
                title="Zoom In"
              >
                <ZoomIn size={15} />
              </button>
            </div>

            {/* Page Navigator */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', backgroundColor: 'rgba(255, 255, 255, 0.08)', padding: '0.2rem 0.6rem', borderRadius: '6px' }}>
              <button 
                onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                disabled={currentPage === 1}
                style={{ color: currentPage === 1 ? '#64748B' : '#FFFFFF', padding: '0.2rem' }}
              >
                <ChevronLeft size={16} />
              </button>
              <span style={{ fontSize: '0.75rem', fontWeight: 700, color: '#FFFFFF' }}>
                {currentPage} / {documentPages.length}
              </span>
              <button 
                onClick={() => setCurrentPage(prev => Math.min(documentPages.length, prev + 1))}
                disabled={currentPage === documentPages.length}
                style={{ color: currentPage === documentPages.length ? '#64748B' : '#FFFFFF', padding: '0.2rem' }}
              >
                <ChevronRight size={16} />
              </button>
            </div>

            {/* Close */}
            <button
              onClick={onClose}
              style={{
                width: '32px',
                height: '32px',
                borderRadius: '6px',
                backgroundColor: 'rgba(255, 255, 255, 0.1)',
                color: '#FFFFFF',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                transition: 'background 0.15s'
              }}
              title="Tutup Viewer"
            >
              <X size={18} />
            </button>
          </div>
        </div>

        {/* Viewer Workspace Area with Document Sheet */}
        <div style={{
          flex: 1,
          overflowY: 'auto',
          backgroundColor: '#1E293B',
          padding: 'clamp(0.5rem, 2vw, 2rem)',
          display: 'flex',
          justifyContent: 'center',
          alignItems: 'flex-start',
          position: 'relative'
        }}>
          {/* Main Paper Sheet with Protected Container */}
          <div 
            id="protected-document-sheet"
            className="protected-preview-paper"
            style={{
              width: '100%',
              maxWidth: `${700 * (zoomLevel / 100)}px`,
              minHeight: `${850 * (zoomLevel / 100)}px`,
              backgroundColor: '#FFFFFF',
              color: '#0F172A',
              boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.5), 0 8px 10px -6px rgba(0, 0, 0, 0.5)',
              borderRadius: '4px',
              padding: 'clamp(1.25rem, 4vw, 2.5rem)',
              position: 'relative',
              overflow: 'hidden',
              userSelect: 'none',
              WebkitUserSelect: 'none',
              filter: isBlanked ? 'blur(20px)' : 'none',
              opacity: isBlanked ? 0.05 : 1,
              transition: 'opacity 0.2s, filter 0.2s'
            }}
          >
            {/* DYNAMIC DIAGONAL WATERMARK GRID (HAK CIPTA PERURI) */}
            <div 
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                pointerEvents: 'none',
                zIndex: 10,
                display: 'grid',
                gridTemplateColumns: 'repeat(2, 1fr)',
                gridTemplateRows: 'repeat(3, 1fr)',
                alignItems: 'center',
                justifyItems: 'center',
                overflow: 'hidden'
              }}
            >
              {Array.from({ length: 6 }).map((_, idx) => (
                <div
                  key={idx}
                  style={{
                    transform: 'rotate(-30deg)',
                    fontSize: '1.05rem',
                    fontWeight: 800,
                    color: 'rgba(15, 23, 42, 0.08)',
                    textTransform: 'uppercase',
                    letterSpacing: '0.12em',
                    lineHeight: 1.3,
                    textAlign: 'center',
                    userSelect: 'none'
                  }}
                >
                  PERUM PERCETAKAN UANG RI<br />
                  HAK CIPTA DILINDUNGI • DILARANG SCREENSHOT<br />
                  <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>{proposal?.kode} • {new Date().toISOString().substring(0, 10)}</span>
                </div>
              ))}
            </div>

            {/* Document Header Bar */}
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #CBD5E1', paddingBottom: '0.75rem', marginBottom: '1.5rem', fontSize: '0.75rem', color: '#64748B' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', fontWeight: 700, color: '#0052CC' }}>
                <ShieldCheck size={14} />
                <span>PERURI IAKA 360° SECURE READER</span>
              </div>
              <div>{activePageData.title} • Halaman {currentPage}</div>
            </div>

            {/* Document Body Content */}
            <div style={{ position: 'relative', zIndex: 5 }}>
              {activePageData.content}
            </div>

            {/* Document Footer */}
            <div style={{ position: 'absolute', bottom: '1.5rem', left: '2.5rem', right: '2.5rem', borderTop: '1px solid #E2E8F0', paddingTop: '0.5rem', display: 'flex', justifyContent: 'space-between', fontSize: '0.7rem', color: '#94A3B8' }}>
              <span>Dokumen Resmi Repositori IAKA PERURI</span>
              <span>Halaman {currentPage} dari {documentPages.length}</span>
            </div>
          </div>

          {/* SCREEN BLANKING OVERLAY (WHEN CAPTURE / BLUR DETECTED) */}
          {isBlanked && (
            <div 
              className="screen-capture-shield-overlay"
              style={{
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                bottom: 0,
                backgroundColor: '#020C1B',
                zIndex: 100,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                padding: '2rem',
                textAlign: 'center',
                animation: 'fadeIn 0.15s ease-out'
              }}
            >
              <div style={{
                width: '70px',
                height: '70px',
                borderRadius: '50%',
                backgroundColor: 'rgba(239, 68, 68, 0.2)',
                border: '2px solid #EF4444',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#EF4444',
                marginBottom: '1.25rem',
                animation: 'pulseGlow 1s infinite'
              }}>
                <ShieldAlert size={36} />
              </div>

              <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: '#FFFFFF', marginBottom: '0.5rem' }}>
                Layar Dilindungi Hak Cipta PERURI
              </h2>
              <p style={{ fontSize: '0.9375rem', color: '#FCA5A5', maxWidth: '520px', lineHeight: 1.5, marginBottom: '1.5rem' }}>
                {blankReason || "Aplikasi perekam/tangkapan layar (screenshot tool) terdeteksi. Untuk melindungi kerahasiaan kekayaan intelektual PERURI, tampilan dokumen dikosongkan secara otomatis."}
              </p>

              <div style={{ fontSize: '0.75rem', color: '#94A3B8', backgroundColor: 'rgba(255, 255, 255, 0.05)', padding: '0.5rem 1rem', borderRadius: '6px', border: '1px solid rgba(255, 255, 255, 0.1)' }}>
                Tampilan akan dipulihkan saat jendela difokuskan kembali tanpa aksi capture.
              </div>
            </div>
          )}
        </div>

        {/* Bottom Status Bar */}
        <div style={{
          padding: '0.65rem 1.5rem',
          backgroundColor: '#0A192F',
          borderTop: '1px solid rgba(255, 255, 255, 0.1)',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          fontSize: '0.75rem',
          color: '#94A3B8'
        }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <span style={{ width: '8px', height: '8px', borderRadius: '50%', backgroundColor: '#10B981' }} />
            <span>Perlindungan Hak Cipta & Anti-Capture Aktif</span>
          </div>
          <div>
            Akses: <strong>Public Internal PERURI</strong> • Watermark Terenkripsi ID: <strong>{proposal?.id}</strong>
          </div>
        </div>
      </div>
    </div>
  );
};
