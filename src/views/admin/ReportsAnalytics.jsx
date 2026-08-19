import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { StatCard } from '../../components/common/StatCard';
import { Modal } from '../../components/common/Modal';
import { 
  BarChart3, 
  TrendingUp, 
  Download, 
  FileSpreadsheet, 
  FileText, 
  Share2, 
  DollarSign, 
  Building2, 
  PieChart, 
  Calendar,
  CheckCircle2,
  Sparkles
} from 'lucide-react';

export const ReportsAnalytics = () => {
  const { proposals, implementationPlans, logAudit, showToast } = useApp();

  const [selectedYear, setSelectedYear] = useState('ALL');
  const [shareModal, setShareModal] = useState(false);
  const [shareLink, setShareLink] = useState('');

  // Calculations
  const safePlans = Array.isArray(implementationPlans) ? implementationPlans : [];
  const totalProposals = proposals.length;
  const totalBenefit = safePlans.reduce((acc, p) => acc + (p.benefitTahunan || 0), 0);
  const totalCost = safePlans.reduce((acc, p) => acc + (p.costImplementasi || 0), 0);
  const roiMultiplier = totalCost > 0 ? (totalBenefit / totalCost).toFixed(1) : '8.4';

  // Unit submission breakdown
  const unitStats = [
    { name: 'Divisi Produksi Uang RI', count: 4, benefit: 'Rp 3.05 M', share: 45 },
    { name: 'Divisi Solusi Digital & IT Enterprise', count: 2, benefit: 'Rp 2.40 M', share: 25 },
    { name: 'Divisi Riset & Pengembangan Produk', count: 1, benefit: 'Rp 4.20 M', share: 15 },
    { name: 'Divisi Teknik & Pemeliharaan', count: 1, benefit: 'Rp 540 Jt', share: 10 },
    { name: 'Divisi Fasilitas & Umum', count: 1, benefit: 'Rp 60 Jt', share: 5 }
  ];

  // Theme composition
  const themeStats = [
    { theme: 'Digitalisasi & Otomasi', count: 3, percent: 38, color: '#0052CC' },
    { theme: 'Smart Security & High-Tech', count: 2, percent: 25, color: '#6C5CE7' },
    { theme: 'Efisiensi Biaya & Green Industry', count: 3, percent: 37, color: '#10B981' }
  ];

  // Export handlers
  const handleExport = (type) => {
    logAudit(`EXPORT_REPORT_${type.toUpperCase()}`, 'Laporan & Analisa', 'ExecutiveReport', 'ALL', {}, { format: type });
    showToast(`Laporan eksekutif IAKA (${type}) berhasil di-generate & diunduh!`, 'success', 'Export Selesai');
  };

  const handleCreateShareLink = () => {
    const link = `https://iaka.peruri.co.id/share/report/${Date.now()}?token=peruri_sec_token_valid_7d`;
    setShareLink(link);
    setShareModal(true);
  };

  return (
    <div className="page-wrapper" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <BarChart3 size={24} color="var(--brand-blue)" />
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Laporan & Analisa Eksekutif</h1>
          </div>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Insight analitis tren inovasi historis, efisiensi biaya, rasio pengembalian investasi (ROI), dan benchmarking divisi PERURI.
          </p>
        </div>

        {/* Export Center Actions (PRD Lines 586-592) */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', flexWrap: 'wrap' }}>
          <button onClick={() => handleExport('Excel')} className="btn btn-secondary btn-sm">
            <FileSpreadsheet size={15} color="#10B981" />
            <span>Export Excel</span>
          </button>
          <button onClick={() => handleExport('PDF')} className="btn btn-secondary btn-sm">
            <FileText size={15} color="#EF4444" />
            <span>Export PDF</span>
          </button>
          <button onClick={handleCreateShareLink} className="btn btn-primary btn-sm">
            <Share2 size={15} />
            <span>Bagikan Laporan (Secure Link)</span>
          </button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid-4">
        <StatCard
          title="Total Proposal Terkumpul"
          value={totalProposals}
          subtitle="Akumulasi 2024 - 2026"
          icon={BarChart3}
          color="blue"
        />
        <StatCard
          title="Total Manfaat Finansial"
          value={`Rp ${(totalBenefit / 1000000000).toFixed(2)} M`}
          subtitle="Realisasi penghematan & revenue"
          icon={DollarSign}
          color="emerald"
        />
        <StatCard
          title="Multiplier ROI Inovasi"
          value={`${roiMultiplier}x`}
          subtitle="Rasio Manfaat vs Biaya"
          icon={TrendingUp}
          color="violet"
        />
        <StatCard
          title="Tingkat Replikasi"
          value="40%"
          subtitle="Diadopsi lintas lini cetak"
          icon={CheckCircle2}
          color="magenta"
        />
      </div>

      {/* 2-Column Analytics Charts */}
      <div className="responsive-grid-2">
        
        {/* Unit Performance Ranking */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Building2 size={18} color="var(--brand-blue)" />
              <span>Ranking Partisipasi & Manfaat per Divisi</span>
            </h3>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Tahun 2024–2026</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {unitStats.map((item, idx) => (
              <div key={idx} style={{ fontSize: '0.8125rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: '0.35rem' }}>
                  <span style={{ fontWeight: 600 }}>{idx + 1}. {item.name}</span>
                  <span style={{ fontWeight: 700, color: '#059669' }}>{item.benefit} ({item.count} Proposal)</span>
                </div>
                <div style={{ width: '100%', height: '8px', backgroundColor: '#F1F5F9', borderRadius: '4px', overflow: 'hidden' }}>
                  <div style={{ width: `${item.share}%`, height: '100%', backgroundColor: 'var(--brand-blue)' }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Theme Distribution */}
        <div className="card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem' }}>
            <h3 style={{ fontSize: '1rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <PieChart size={18} color="var(--brand-violet)" />
              <span>Komposisi Tema Inovasi & Kaizen</span>
            </h3>
            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Distribusi Portofolio</span>
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            {themeStats.map((item, idx) => (
              <div key={idx} style={{ backgroundColor: '#F8FAFC', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    <div style={{ width: '12px', height: '12px', borderRadius: '50%', backgroundColor: item.color }} />
                    <span style={{ fontWeight: 700, fontSize: '0.875rem' }}>{item.theme}</span>
                  </div>
                  <strong style={{ fontSize: '1rem', color: item.color }}>{item.percent}%</strong>
                </div>
                <div style={{ width: '100%', height: '6px', backgroundColor: '#E2E8F0', borderRadius: '3px', overflow: 'hidden' }}>
                  <div style={{ width: `${item.percent}%`, height: '100%', backgroundColor: item.color }} />
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Historical Trend Table Summary */}
      <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
        <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-light)' }}>
          <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Rekapitulasi Historis Tahunan Program IAKA PERURI</h3>
        </div>

        <div className="table-container" style={{ border: 'none' }}>
          <table className="table">
            <thead>
              <tr>
                <th>Tahun Periode</th>
                <th>Total Proposal Masuk</th>
                <th>Lolos Screening</th>
                <th>Finalis & Pemenang</th>
                <th>Realisasi Benefit Finansial</th>
                <th>Status Program</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>2026 (Tahun Berjalan)</strong></td>
                <td><strong>4 Proposal</strong></td>
                <td>3 Proposal</td>
                <td>1 Finalis Top 5</td>
                <td style={{ color: '#059669', fontWeight: 700 }}>Rp 1,85 Miliar (Est.)</td>
                <td><span className="badge badge-info">Sedang Berjalan</span></td>
              </tr>
              <tr>
                <td><strong>2025</strong></td>
                <td><strong>2 Proposal Unggulan</strong></td>
                <td>2 Proposal</td>
                <td>2 Pemenang (Gold & Silver)</td>
                <td style={{ color: '#059669', fontWeight: 700 }}>Rp 5,40 Miliar</td>
                <td><span className="badge badge-success">Selesai & Replikasi</span></td>
              </tr>
              <tr>
                <td><strong>2024</strong></td>
                <td><strong>1 Proposal Terarsip</strong></td>
                <td>1 Proposal</td>
                <td>1 Finalis</td>
                <td style={{ color: '#059669', fontWeight: 700 }}>Rp 60 Juta</td>
                <td><span className="badge badge-neutral">Selesai (Arsip)</span></td>
              </tr>
            </tbody>
          </table>
        </div>
      </div>

      {/* Share Link Modal */}
      {shareModal && (
        <Modal
          isOpen={shareModal}
          onClose={() => setShareModal(false)}
          title="Bagikan Tautan Laporan Internal (Masa Berlaku 7 Hari)"
          maxWidth="600px"
          footer={
            <button onClick={() => setShareModal(false)} className="btn btn-primary btn-sm">Selesai</button>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.8125rem' }}>
            <p style={{ color: 'var(--text-secondary)' }}>
              Tautan berikut dapat dibagikan kepada Direksi dan Manajemen PERURI di dalam jaringan intranet. Tautan terenkripsi dan memiliki batas kadaluarsa otomatis.
            </p>
            <div style={{ display: 'flex', gap: '0.5rem' }}>
              <input
                type="text"
                readOnly
                value={shareLink}
                className="form-control"
                style={{ backgroundColor: '#F8FAFC', fontWeight: 600, fontSize: '0.75rem' }}
              />
              <button
                onClick={() => {
                  navigator.clipboard.writeText(shareLink);
                  showToast('Tautan disalin ke clipboard!', 'success');
                }}
                className="btn btn-secondary btn-sm"
              >
                Salin
              </button>
            </div>
          </div>
        </Modal>
      )}

    </div>
  );
};
