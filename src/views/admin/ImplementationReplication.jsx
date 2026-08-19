import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { StatCard } from '../../components/common/StatCard';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Modal } from '../../components/common/Modal';
import { 
  GitBranch, 
  TrendingUp, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  Layers, 
  DollarSign, 
  Building2, 
  User, 
  FileText, 
  Plus, 
  Edit3, 
  ShieldCheck,
  ChevronRight
} from 'lucide-react';

export const ImplementationReplication = () => {
  const { 
    implementationPlans = [], 
    updateImplementationPhase, 
    toggleEvidenceItem, 
    logAudit, 
    showToast 
  } = useApp();

  const [selectedImp, setSelectedImp] = useState(null);
  const [evidenceModalImp, setEvidenceModalImp] = useState(null);

  const safePlans = Array.isArray(implementationPlans) ? implementationPlans : [];

  // KPIs
  const totalImplemented = safePlans.filter(p => p.phase === 'Rollout' || p.phase === 'Replicated' || p.phase === 'Closed').length;
  const totalReplicated = safePlans.filter(p => p.phase === 'Replicated').length;
  const totalBenefit = safePlans.reduce((acc, p) => acc + (p.benefitTahunan || 0), 0);
  const totalCost = safePlans.reduce((acc, p) => acc + (p.costImplementasi || 0), 0);

  const formatRupiah = (val) => {
    return new Intl.NumberFormat('id-ID', { style: 'currency', currency: 'IDR', maximumFractionDigits: 0 }).format(val || 0);
  };

  const handleUpdatePhase = (impId, newPhase, newStatus) => {
    if (updateImplementationPhase) {
      updateImplementationPhase(impId, newPhase, newStatus);
    }
    if (selectedImp && selectedImp.id === impId) {
      setSelectedImp(prev => ({ ...prev, phase: newPhase, status: newStatus }));
    }
  };

  const defaultEvidences = [
    { id: "E1", item: "Berita Acara Serah Terima Modifikasi / Proyek", status: "Verified", date: "2026-01-15" },
    { id: "E2", item: "Hasil Uji Mutu & Evaluasi Keberhasilan Operasional", status: "Verified", date: "2026-02-01" },
    { id: "E3", item: "Laporan Reduksi Biaya & Efisiensi dari Tim Terkait", status: "In Progress", date: null },
    { id: "E4", item: "Sertifikat Replikasi Lintas Divisi PERURI", status: "Pending", date: null }
  ];

  return (
    <div className="page-wrapper" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <GitBranch size={24} color="var(--brand-blue)" />
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Monitoring Implementasi & Replikasi</h1>
          </div>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Pelacakan rollout inovasi pasca-lomba, adopsi replikasi lintas divisi, verifikasi evidence, dan realisasi benefit keuangan.
          </p>
        </div>
      </div>

      {/* KPI Cards (PRD Line 533) */}
      <div className="grid-4">
        <StatCard
          title="Inovasi Terimplementasi"
          value={totalImplemented}
          subtitle="Pilot hingga Full Rollout"
          icon={CheckCircle2}
          color="blue"
        />
        <StatCard
          title="Direplikasi Lintas Divisi"
          value={totalReplicated}
          subtitle="Adopsi unit sekuriti & umum"
          icon={GitBranch}
          color="violet"
        />
        <StatCard
          title="Total Benefit Tahunan"
          value={`Rp ${(totalBenefit / 1000000000).toFixed(2)} M`}
          subtitle={`Cost Investasi: Rp ${(totalCost / 1000000).toFixed(0)} Jt`}
          icon={DollarSign}
          color="emerald"
        />
        <StatCard
          title="Pipeline Aktif"
          value={safePlans.length}
          subtitle="Proyek dalam pemantauan"
          icon={Layers}
          color="magenta"
        />
      </div>

      {/* Pipeline Funnel Header */}
      <div className="card" style={{ padding: '1.25rem 1.5rem' }}>
        <h3 style={{ fontSize: '0.9375rem', fontWeight: 700, marginBottom: '1rem' }}>
          Tahapan Pipeline Rollout Inovasi
        </h3>

        <div className="pipeline-grid">
          {[
            { id: 'Planned', label: '1. Planned', count: safePlans.filter(p => p.phase === 'Planned').length, color: '#94A3B8' },
            { id: 'Pilot', label: '2. Pilot Project', count: safePlans.filter(p => p.phase === 'Pilot').length, color: '#0284C7' },
            { id: 'Rollout', label: '3. Full Rollout', count: safePlans.filter(p => p.phase === 'Rollout').length, color: '#2563EB' },
            { id: 'Replicated', label: '4. Replicated', count: safePlans.filter(p => p.phase === 'Replicated').length, color: '#7C3AED' },
            { id: 'Closed', label: '5. Completed / Closed', count: safePlans.filter(p => p.phase === 'Closed').length, color: '#059669' }
          ].map(stage => (
            <div
              key={stage.id}
              style={{
                backgroundColor: '#F8FAFC',
                borderRadius: 'var(--radius-sm)',
                padding: '0.85rem',
                borderLeft: `4px solid ${stage.color}`,
                borderTop: '1px solid var(--border-light)',
                borderRight: '1px solid var(--border-light)',
                borderBottom: '1px solid var(--border-light)'
              }}
            >
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)' }}>{stage.label}</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '0.2rem' }}>
                {stage.count} <span style={{ fontSize: '0.75rem', fontWeight: 500, color: 'var(--text-muted)' }}>proyek</span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Main Table Tracking Implementasi (PRD Line 534) */}
      <div className="table-container">
        <table className="table">
          <thead>
            <tr>
              <th>Kode & Inovasi</th>
              <th>Unit Asal ➜ Unit Penerap</th>
              <th>Tahap Rollout</th>
              <th>Status Pelaksanaan</th>
              <th>Benefit Tahunan</th>
              <th>Evidence Terverifikasi</th>
              <th style={{ textAlign: 'right' }}>Aksi Admin</th>
            </tr>
          </thead>
          <tbody>
            {safePlans.length === 0 ? (
              <tr>
                <td colSpan={7} style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>
                  Belum ada proyek dalam pipeline implementasi.
                </td>
              </tr>
            ) : (
              safePlans.map(item => {
                const evidenceList = Array.isArray(item.evidenceChecklist) ? item.evidenceChecklist : defaultEvidences;
                const verifiedEvidenceCount = evidenceList.filter(e => e.status === 'Verified').length;
                const kode = item.proposal?.kode || item.kodeProposal || item.proposalId || item.id;
                const judul = item.proposal?.judul || item.judul || 'Inovasi Terdaftar';
                const unitAsal = item.proposal?.unitPengusul || item.unitAsal || 'Divisi Produksi Uang RI';
                const unitPenerap = Array.isArray(item.unitPenerapList) ? item.unitPenerapList.join(', ') : (item.proposal?.unitPenerap || item.unitPenerap || 'Divisi Dokumen Sekuriti');

                return (
                  <tr key={item.id || item.proposalId}>
                    <td style={{ maxWidth: '280px' }}>
                      <div style={{ fontWeight: 700, color: 'var(--brand-blue)', fontSize: '0.8125rem' }}>
                        {kode}
                      </div>
                      <div style={{ fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.3, marginTop: '0.15rem' }}>
                        {judul}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                        Prioritas: <strong>{item.priority || 'Tinggi'}</strong>
                      </div>
                    </td>
                    <td>
                      <div style={{ fontSize: '0.78125rem', fontWeight: 600 }}>{unitAsal}</div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--brand-blue)', display: 'flex', alignItems: 'center', gap: '0.2rem', marginTop: '0.15rem' }}>
                        <span>➜ Diadopsi:</span>
                        <strong>{unitPenerap}</strong>
                      </div>
                    </td>
                    <td><StatusBadge status={item.phase || 'Planned'} /></td>
                    <td><StatusBadge status={item.status || 'In Progress'} /></td>
                    <td>
                      <div style={{ fontWeight: 700, color: '#059669', fontSize: '0.8125rem' }}>
                        {formatRupiah(item.benefitTahunan)}
                      </div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        Biaya: {formatRupiah(item.costImplementasi || 45000000)}
                      </div>
                    </td>
                    <td>
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                        <span className="badge badge-success" style={{ fontSize: '0.7rem' }}>
                          {verifiedEvidenceCount} / {evidenceList.length} Evidence
                        </span>
                      </div>
                    </td>
                    <td style={{ textAlign: 'right' }}>
                      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.4rem' }}>
                        <button
                          onClick={() => setSelectedImp({
                            ...item,
                            evidenceChecklist: evidenceList,
                            kodeProposal: kode,
                            judul,
                            unitAsal,
                            unitPenerap,
                            picAsal: item.pic || item.picAsal || 'PIC Inovator',
                            picPenerap: item.picPenerap || 'PIC Penerap',
                            risiko: item.notes || item.risiko || 'Pemantauan berkala proses rollout.'
                          })}
                          className="btn btn-outline btn-sm"
                          title="Detail Implementasi"
                        >
                          <Edit3 size={13} />
                          <span>Detail</span>
                        </button>
                        <button
                          onClick={() => setEvidenceModalImp({
                            ...item,
                            evidenceChecklist: evidenceList,
                            kodeProposal: kode
                          })}
                          className="btn btn-primary btn-sm"
                          title="Checklist Evidence"
                        >
                          <ShieldCheck size={13} />
                          <span>Evidence</span>
                        </button>
                      </div>
                    </td>
                  </tr>
                );
              })
            )}
          </tbody>
        </table>
      </div>

      {/* Modal Detail & Update Phase Implementasi */}
      {selectedImp && (
        <Modal
          isOpen={!!selectedImp}
          onClose={() => setSelectedImp(null)}
          title={`Detail Rollout: ${selectedImp.kodeProposal || selectedImp.proposalId}`}
          maxWidth="700px"
          footer={
            <button onClick={() => setSelectedImp(null)} className="btn btn-secondary btn-sm">Tutup</button>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', fontSize: '0.8125rem' }}>
            <div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>{selectedImp.judul}</h3>
              <div style={{ color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                PIC Unit Asal: <strong>{selectedImp.picAsal || selectedImp.pic || 'PIC Inovator'}</strong> | PIC Penerap: <strong>{selectedImp.picPenerap || 'PIC Unit Penerap'}</strong>
              </div>
            </div>

            {/* Quick Update Stage Controls */}
            <div style={{ backgroundColor: '#F8FAFC', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }}>
              <strong style={{ display: 'block', marginBottom: '0.5rem' }}>Perbarui Tahap Rollout (Admin Only):</strong>
              <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                {['Planned', 'Pilot', 'Rollout', 'Replicated', 'Closed'].map(phase => (
                  <button
                    key={phase}
                    onClick={() => handleUpdatePhase(selectedImp.id || selectedImp.proposalId, phase, phase === 'Closed' ? 'Completed' : 'In Progress')}
                    style={{
                      padding: '0.35rem 0.75rem',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '0.75rem',
                      fontWeight: 700,
                      backgroundColor: selectedImp.phase === phase ? 'var(--brand-blue)' : '#FFFFFF',
                      color: selectedImp.phase === phase ? '#FFFFFF' : 'var(--text-primary)',
                      border: '1px solid var(--border-medium)',
                      cursor: 'pointer'
                    }}
                  >
                    {phase}
                  </button>
                ))}
              </div>
            </div>

            <div className="form-row-2">
              <div style={{ backgroundColor: '#ECFDF5', padding: '0.85rem', borderRadius: 'var(--radius-sm)' }}>
                <span style={{ color: '#065F46', fontWeight: 700, display: 'block' }}>Realisasi Manfaat Finansial:</span>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#047857', marginTop: '0.2rem' }}>
                  {formatRupiah(selectedImp.benefitTahunan)} / tahun
                </div>
              </div>

              <div style={{ backgroundColor: '#EFF6FF', padding: '0.85rem', borderRadius: 'var(--radius-sm)' }}>
                <span style={{ color: '#1E40AF', fontWeight: 700, display: 'block' }}>Potensi Replikasi:</span>
                <p style={{ fontSize: '0.75rem', color: '#1E3A8A', marginTop: '0.2rem' }}>
                  {selectedImp.replicationPotential || 'Tinggi (Dapat diterapkan pada lini terkait)'}
                </p>
              </div>
            </div>

            <div>
              <strong>Analisis Risiko & Hambatan Teknis:</strong>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem', lineHeight: 1.5 }}>
                {selectedImp.risiko || selectedImp.notes || 'Monitoring berkala pada lini operasional.'}
              </p>
            </div>
          </div>
        </Modal>
      )}

      {/* Modal Evidence Checklist Verification (PRD Line 526 & 545) */}
      {evidenceModalImp && (
        <Modal
          isOpen={!!evidenceModalImp}
          onClose={() => setEvidenceModalImp(null)}
          title={`Checklist & Verifikasi Evidence: ${evidenceModalImp.kodeProposal || evidenceModalImp.proposalId}`}
          maxWidth="650px"
          footer={
            <button onClick={() => setEvidenceModalImp(null)} className="btn btn-primary btn-sm">Selesai Verifikasi</button>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.8125rem' }}>
            <div style={{ fontSize: '0.78125rem', color: 'var(--text-secondary)', backgroundColor: '#F8FAFC', padding: '0.75rem', borderRadius: 'var(--radius-sm)' }}>
              Verifikasi dokumen berita acara serah terima, hasil uji laboratorium, dan sertifikat replikasi resmi unit.
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
              {(evidenceModalImp.evidenceChecklist || defaultEvidences).map(ev => (
                <div
                  key={ev.id}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.85rem 1rem',
                    borderRadius: 'var(--radius-sm)',
                    backgroundColor: '#FFFFFF',
                    border: '1px solid var(--border-light)'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                    <FileText size={16} color="var(--brand-blue)" />
                    <div>
                      <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{ev.item}</div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        Status: <strong style={{ color: ev.status === 'Verified' ? '#10B981' : '#D97706' }}>{ev.status}</strong> {ev.date && `• ${ev.date}`}
                      </div>
                    </div>
                  </div>

                  <button
                    onClick={() => {
                      const newStat = ev.status === 'Verified' ? 'Pending' : 'Verified';
                      if (toggleEvidenceItem) {
                        toggleEvidenceItem(evidenceModalImp.id, ev.id, newStat);
                      }
                      setEvidenceModalImp(prev => ({
                        ...prev,
                        evidenceChecklist: (prev.evidenceChecklist || defaultEvidences).map(e => e.id === ev.id ? { ...e, status: newStat, date: newStat === 'Verified' ? '2026-02-12' : null } : e)
                      }));
                    }}
                    className={ev.status === 'Verified' ? 'btn btn-secondary btn-sm' : 'btn btn-primary btn-sm'}
                    style={{ fontSize: '0.75rem' }}
                  >
                    {ev.status === 'Verified' ? 'Batalkan' : 'Verifikasi OK'}
                  </button>
                </div>
              ))}
            </div>
          </div>
        </Modal>
      )}

    </div>
  );
};
