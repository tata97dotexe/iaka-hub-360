import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { StatCard } from '../../components/common/StatCard';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Modal } from '../../components/common/Modal';
import { 
  ShieldCheck, 
  GitCompare, 
  AlertTriangle, 
  CheckCircle2, 
  FileText, 
  MessageSquare, 
  RefreshCw, 
  Sliders, 
  Send, 
  Eye, 
  Flag, 
  ArrowRight,
  Sparkles,
  Info
} from 'lucide-react';

export const ComplianceSimilarity = () => {
  const { 
    proposals, 
    compliancePairs, 
    handleComplianceAction, 
    logAudit, 
    showToast 
  } = useApp();

  const [activeTab, setActiveTab] = useState('compare'); // 'compare' | 'queue'
  const safePairs = Array.isArray(compliancePairs) ? compliancePairs : [];
  const [selectedPairId, setSelectedPairId] = useState(safePairs[0]?.id || 'COMP-001');

  // Side-by-side selected proposals
  const currentPair = safePairs.find(c => c.id === selectedPairId) || safePairs[0] || {};
  const [propAId, setPropAId] = useState(currentPair?.proposalAId || 'IAKA-2026-009');
  const [propBId, setPropBId] = useState(currentPair?.proposalBId || 'IAKA-2024-031');

  const safeProposals = Array.isArray(proposals) ? proposals : [];
  const proposalA = safeProposals.find(p => p.id === propAId || p.kode === propAId) || safeProposals[0] || { kode: 'IAKA-2026-009', tahun: 2026, judul: 'Proposal Inovasi', unitPengusul: 'Divisi Terkait', inovator: 'Inovator', masalah: 'Latar belakang masalah' };
  const proposalB = safeProposals.find(p => p.id === propBId || p.kode === propBId) || safeProposals[1] || { kode: 'IAKA-2024-031', tahun: 2024, judul: 'Arsip Pembanding', unitPengusul: 'Divisi Pembanding', inovator: 'Inovator', masalah: 'Latar belakang masalah pembanding' };

  // Action Modal State
  const [actionModal, setActionModal] = useState(null); // { type: 'Minta Klarifikasi' | 'Flag' | 'Approve', pairId }
  const [actionNote, setActionNote] = useState('');

  // KPIs
  const totalAlerts = safePairs.filter(c => (c.similarityScore || c.score || 0) >= 70).length;
  const totalReviewed = safePairs.filter(c => (c.statusTindakan === 'Setujui Lolos Screening' || c.status === 'Reviewed')).length;
  const totalPending = safePairs.filter(c => (!c.statusTindakan || c.statusTindakan === 'Pending' || c.status === 'Pending Review')).length;

  const handleTriggerAction = () => {
    if (!actionModal) return;
    handleComplianceAction(actionModal.pairId, actionModal.type, actionNote);
    setActionModal(null);
    setActionNote('');
  };

  return (
    <div className="page-wrapper" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <ShieldCheck size={24} color="var(--brand-violet)" />
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Compliance & Similarity Check</h1>
          </div>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Analisis kemiripan proposal berbasis NLP, deteksi duplikasi konten, dan workflow klarifikasi inovator.
          </p>
        </div>

        {/* Tab Controls */}
        <div style={{
          display: 'flex',
          backgroundColor: '#FFFFFF',
          padding: '0.35rem',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-light)',
          gap: '0.35rem'
        }}>
          <button
            onClick={() => setActiveTab('compare')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.5rem 1rem',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.8125rem',
              fontWeight: 700,
              backgroundColor: activeTab === 'compare' ? 'var(--brand-blue)' : 'transparent',
              color: activeTab === 'compare' ? '#FFFFFF' : 'var(--text-secondary)'
            }}
          >
            <GitCompare size={15} />
            <span>Komparasi Proposal</span>
          </button>
          <button
            onClick={() => setActiveTab('queue')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.4rem',
              padding: '0.5rem 1rem',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.8125rem',
              fontWeight: 700,
              backgroundColor: activeTab === 'queue' ? 'var(--brand-blue)' : 'transparent',
              color: activeTab === 'queue' ? '#FFFFFF' : 'var(--text-secondary)'
            }}
          >
            <ShieldCheck size={15} />
            <span>Review Queue ({totalPending})</span>
          </button>
        </div>

      </div>

      {/* KPI Cards */}
      <div className="grid-4">
        <StatCard
          title="Similarity Alerts"
          value={totalAlerts}
          subtitle="Skor di atas threshold 70%"
          icon={AlertTriangle}
          color="amber"
        />
        <StatCard
          title="Antrean Review"
          value={totalPending}
          subtitle="Memerlukan telaah manusia"
          icon={ShieldCheck}
          color="rose"
        />
        <StatCard
          title="Telah Ditinjau"
          value={totalReviewed}
          subtitle="Kasus terselesaikan"
          icon={CheckCircle2}
          color="emerald"
        />
        <StatCard
          title="Threshold Aktif"
          value="≥ 70%"
          subtitle="Tinggi (Wajib Review)"
          icon={Sliders}
          color="blue"
        />
      </div>

      {/* TAB 1: DUAL PROPOSAL COMPARISON (PRD Section 12.1) */}
      {activeTab === 'compare' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>
          
          {/* Comparison Selector Card */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Pilih Pasangan Proposal untuk Dianalisis</h3>
              <span className="badge badge-purple">AI Text Matching Engine v2.4</span>
            </div>

            <div className="form-row-3" style={{ alignItems: 'center' }}>
              <div>
                <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem' }}>
                  Proposal A (Kandidat Baru 2026)
                </label>
                <select
                  className="form-control"
                  value={propAId}
                  onChange={(e) => setPropAId(e.target.value)}
                >
                  {proposals.map(p => (
                    <option key={p.id} value={p.id}>{p.kode} - {p.judul.substring(0, 40)}...</option>
                  ))}
                </select>
              </div>

              <div style={{ padding: '0.5rem', backgroundColor: '#F1F5F9', borderRadius: '50%', color: 'var(--text-muted)' }}>
                <ArrowRight size={20} />
              </div>

              <div>
                <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem' }}>
                  Proposal B (Arsip Pembanding)
                </label>
                <select
                  className="form-control"
                  value={propBId}
                  onChange={(e) => setPropBId(e.target.value)}
                >
                  {proposals.map(p => (
                    <option key={p.id} value={p.id}>{p.kode} - {p.judul.substring(0, 40)}...</option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* Similarity Dial & Overlap Summary */}
          <div className="responsive-grid-sidebar" style={{
            backgroundColor: '#FFFFFF',
            borderRadius: 'var(--radius-lg)',
            padding: '1.5rem',
            border: '1px solid var(--border-light)',
            boxShadow: 'var(--shadow-sm)',
            alignItems: 'center'
          }}>
            {/* Score Dial */}
            <div style={{
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              backgroundColor: '#FEF3C7',
              borderRadius: 'var(--radius-md)',
              padding: '1.5rem',
              border: '2px solid #FDE68A',
              textAlign: 'center'
            }}>
              <span style={{ fontSize: '0.75rem', fontWeight: 800, color: '#92400E', textTransform: 'uppercase' }}>
                Similarity Score
              </span>
              <div style={{ fontSize: '3rem', fontWeight: 900, color: '#D97706', fontFamily: 'var(--font-heading)', lineHeight: 1.1, margin: '0.5rem 0' }}>
                {currentPair?.score || 78}%
              </div>
              <span className="badge badge-warning" style={{ backgroundColor: '#FDE68A', color: '#78350F' }}>
                Level: {currentPair?.level || 'Tinggi'}
              </span>
            </div>

            {/* Overlap Details & Keywords */}
            <div>
              <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem' }}>
                Deteksi Kemiripan Kata Kunci & Frasa (NLP Token Overlap)
              </h4>
              <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.5, marginBottom: '0.75rem' }}>
                Ditemukan <strong>7 kata kunci identik</strong> dan <strong>2 bagian dokumen</strong> dengan struktur paragraf sangat mirip antara kedua berkas.
              </p>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem', marginBottom: '1rem' }}>
                {(currentPair?.matchedKeywords || ['sensor suhu', 'monitoring HVAC', 'kelembapan', 'gedung produksi', 'chiller', 'RS-485', 'LoRaWAN']).map((kw, i) => (
                  <span
                    key={i}
                    style={{
                      fontSize: '0.75rem',
                      fontWeight: 600,
                      backgroundColor: '#EFF6FF',
                      color: '#1E40AF',
                      padding: '0.25rem 0.6rem',
                      borderRadius: 'var(--radius-full)',
                      border: '1px solid #BFDBFE'
                    }}
                  >
                    ✦ {kw}
                  </span>
                ))}
              </div>

              {/* Action Buttons for Reviewer */}
              <div style={{ display: 'flex', gap: '0.6rem', flexWrap: 'wrap' }}>
                <button
                  onClick={() => setActionModal({ type: 'Minta Klarifikasi', pairId: currentPair?.id })}
                  className="btn btn-secondary btn-sm"
                >
                  <MessageSquare size={14} />
                  <span>Minta Klarifikasi Inovator</span>
                </button>
                <button
                  onClick={() => setActionModal({ type: 'Kembalikan untuk Perbaikan', pairId: currentPair?.id })}
                  className="btn btn-outline btn-sm"
                >
                  <RefreshCw size={14} />
                  <span>Kembalikan untuk Revisi</span>
                </button>
                <button
                  onClick={() => setActionModal({ type: 'Setujui Lolos Screening', pairId: currentPair?.id })}
                  className="btn btn-primary btn-sm"
                >
                  <CheckCircle2 size={14} />
                  <span>Setujui Lolos Screening</span>
                </button>
              </div>
            </div>
          </div>

          {/* Side-by-Side Metadata & Text Snippets */}
          <div className="responsive-grid-2">
            
            {/* Proposal A Box */}
            <div className="card" style={{ borderTop: '4px solid var(--brand-blue)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <span className="badge badge-info">{proposalA.kode} (Tahun {proposalA.tahun})</span>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>Kandidat Baru</span>
              </div>
              <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem' }}>{proposalA.judul}</h4>
              <div style={{ fontSize: '0.78125rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                Unit: <strong>{proposalA.unitPengusul}</strong> | Inovator: <strong>{proposalA.inovator}</strong>
              </div>

              <div style={{ backgroundColor: '#F8FAFC', padding: '0.85rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)', fontSize: '0.8125rem' }}>
                <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '0.35rem' }}>Cuplikan Teks Latar Belakang:</strong>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.5, backgroundColor: '#FEF3C7', padding: '0.4rem', borderRadius: '4px' }}>
                  "{proposalA.masalah}"
                </p>
              </div>
            </div>

            {/* Proposal B Box */}
            <div className="card" style={{ borderTop: '4px solid var(--brand-violet)' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.5rem' }}>
                <span className="badge badge-purple">{proposalB.kode} (Tahun {proposalB.tahun})</span>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>Arsip Pembanding</span>
              </div>
              <h4 style={{ fontSize: '1rem', fontWeight: 700, marginBottom: '0.5rem' }}>{proposalB.judul}</h4>
              <div style={{ fontSize: '0.78125rem', color: 'var(--text-secondary)', marginBottom: '1rem' }}>
                Unit: <strong>{proposalB.unitPengusul}</strong> | Inovator: <strong>{proposalB.inovator}</strong>
              </div>

              <div style={{ backgroundColor: '#F8FAFC', padding: '0.85rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)', fontSize: '0.8125rem' }}>
                <strong style={{ color: 'var(--text-primary)', display: 'block', marginBottom: '0.35rem' }}>Cuplikan Teks Latar Belakang:</strong>
                <p style={{ color: 'var(--text-secondary)', lineHeight: 1.5, backgroundColor: '#FEF3C7', padding: '0.4rem', borderRadius: '4px' }}>
                  "{proposalB.masalah}"
                </p>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* TAB 2: REVIEW QUEUE TABLE (PRD Section 12.2 & 12.3) */}
      {activeTab === 'queue' && (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-light)' }}>
            <h3 style={{ fontSize: '1.125rem', fontWeight: 700 }}>Antrean Penelaahan Kasus Compliance</h3>
            <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
              Daftar proposal yang terindikasi kemiripan dan membutuhkan keputusan tindak lanjut reviewer manusia.
            </p>
          </div>

          <div className="table-container" style={{ border: 'none' }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Kasus ID</th>
                  <th>Proposal Pengusul</th>
                  <th>Proposal Pembanding</th>
                  <th>Skor Kemiripan</th>
                  <th>Status Compliance</th>
                  <th>Tindakan Terakhir</th>
                  <th style={{ textAlign: 'right' }}>Aksi Review</th>
                </tr>
              </thead>
              <tbody>
                {safePairs.map(item => {
                  const score = item.similarityScore || item.score || 0;
                  const level = item.level || (score >= 70 ? 'Tinggi' : score >= 40 ? 'Sedang' : 'Rendah');
                  const propA = item.proposalAKode || item.proposalAId;
                  const propB = item.proposalBKode || item.proposalBId;
                  const titleA = item.proposalAJudul || 'Proposal Inovasi';
                  const titleB = item.proposalBJudul || 'Arsip Pembanding';
                  const statusLabel = item.statusTindakan || item.status || 'Pending Review';

                  return (
                    <tr key={item.id}>
                      <td><span style={{ fontWeight: 700, color: 'var(--brand-blue)' }}>{item.id}</span></td>
                      <td>
                        <div style={{ fontWeight: 700 }}>{propA}</div>
                        <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>{titleA}</div>
                      </td>
                      <td>
                        <div style={{ fontWeight: 700 }}>{propB}</div>
                        <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)' }}>{titleB}</div>
                      </td>
                      <td>
                        <span className={score >= 70 ? "badge badge-danger" : "badge badge-warning"} style={{ fontWeight: 800, fontSize: '0.8125rem' }}>
                          {score}% ({level})
                        </span>
                      </td>
                      <td>
                        <span className="badge badge-warning">{statusLabel}</span>
                      </td>
                      <td>
                        <div style={{ fontSize: '0.75rem', fontWeight: 600 }}>{item.actionTaken || item.statusTindakan || 'Belum Ada'}</div>
                        <div style={{ fontSize: '0.6875rem', color: 'var(--text-muted)' }}>{item.actionDate || item.reviewerName || '-'}</div>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <button
                          onClick={() => {
                            setPropAId(item.proposalAId || item.proposalAKode);
                            setPropBId(item.proposalBId || item.proposalBKode);
                            setActiveTab('compare');
                          }}
                          className="btn btn-primary btn-sm"
                        >
                          <Eye size={13} />
                          <span>Buka Komparasi</span>
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal Tindakan Reviewer */}
      {actionModal && (
        <Modal
          isOpen={!!actionModal}
          onClose={() => setActionModal(null)}
          title={`Tindakan Reviewer: ${actionModal.type}`}
          maxWidth="600px"
          footer={
            <>
              <button onClick={() => setActionModal(null)} className="btn btn-secondary btn-sm">Batal</button>
              <button onClick={handleTriggerAction} className="btn btn-primary btn-sm">
                <Send size={14} />
                <span>Kirim & Update Status</span>
              </button>
            </>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.8125rem' }}>
            <div style={{ backgroundColor: '#F8FAFC', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }}>
              <strong>Tindakan yang dipilih:</strong> {actionModal.type}
              <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem', marginTop: '0.2rem' }}>
                Hasil tindakan ini akan dicatat dalam audit log dan diteruskan ke halaman Monitoring Status Submission milik inovator terkait.
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Catatan & Arahan untuk Inovator</label>
              <textarea
                className="form-control"
                rows={4}
                placeholder="Tuliskan alasan permintaan klarifikasi atau arahan dokumen yang perlu direvisi..."
                value={actionNote}
                onChange={(e) => setActionNote(e.target.value)}
              />
            </div>
          </div>
        </Modal>
      )}

    </div>
  );
};
