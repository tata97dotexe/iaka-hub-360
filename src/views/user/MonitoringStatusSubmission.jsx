import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Modal } from '../../components/common/Modal';
import { ProtectedDocumentViewer } from '../../components/common/ProtectedDocumentViewer';
import { 
  Activity, 
  CheckCircle2, 
  Clock, 
  AlertTriangle, 
  FileText, 
  MessageSquare, 
  Send, 
  UploadCloud, 
  Calendar, 
  User, 
  Building2, 
  ChevronRight,
  ShieldAlert,
  Sparkles,
  Eye,
  Lock
} from 'lucide-react';


export const MonitoringStatusSubmission = () => {
  const { 
    proposals, 
    submissionEvents, 
    selectedProposalId, 
    setSelectedProposalId, 
    showToast,
    logAudit,
    currentUser,
    currentRole,
    setActivePage
  } = useApp();

  const [clarificationModal, setClarificationModal] = useState(false);
  const [clarificationText, setClarificationText] = useState('');
  const [revisionFile, setRevisionFile] = useState(null);
  const [previewProposal, setPreviewProposal] = useState(null);
  const [previewFile, setPreviewFile] = useState(null);

  const isInnovatorRole = currentRole === 'innovator';

  // Filter proposal milik user inovator sendiri (Ketua Tim / Inovator Pengusul)
  const safeProposals = Array.isArray(proposals) ? proposals : [];
  const userProposals = useMemo(() => {
    if (!currentUser) return safeProposals;
    const uEmail = (currentUser.email || '').toLowerCase().trim();
    const uName = (currentUser.name || '').toLowerCase().trim();
    const uTeam = (currentUser.teamName || '').toLowerCase().trim();
    const uNpk = (currentUser.npk || '').toLowerCase().trim();

    return safeProposals.filter(p => {
      const pCreatedBy = (p.createdBy || '').toLowerCase();
      const pInovator = (p.inovator || '').toLowerCase();
      const pInovatorEmail = (p.inovatorEmail || '').toLowerCase();

      const matchEmail = (uEmail && (pCreatedBy === uEmail || pInovatorEmail === uEmail));
      const matchName = (uName && pInovator.includes(uName));
      const matchTeam = (uTeam && pInovator.includes(uTeam));
      const matchNpk = (uNpk && (pCreatedBy.includes(uNpk) || pInovator.includes(uNpk)));

      return matchEmail || matchName || matchTeam || matchNpk;
    });
  }, [safeProposals, currentUser]);

  // Jika login sebagai Inovator, HANYA tampilkan proposal miliknya sendiri
  const displayedProposals = isInnovatorRole ? userProposals : safeProposals;
  
  const currentProposal = displayedProposals.find(p => p.id === selectedProposalId || p.kode === selectedProposalId) || displayedProposals[0] || null;

  // Filter events for this proposal
  const safeEvents = Array.isArray(submissionEvents) ? submissionEvents : [];
  const currentEvents = safeEvents.filter(e => e.proposalId === currentProposal?.id || e.proposalId === currentProposal?.kode);

  // Stepper Stage Definitions
  const stages = [
    { id: 'Draft', label: 'Draft Proposal' },
    { id: 'Submitted', label: 'Terkirim (Submitted)' },
    { id: 'Screening', label: 'Screening & Similarity' },
    { id: 'Review', label: 'Review & Penilaian Juri' },
    { id: 'Finalis', label: 'Finalis Top 5' },
    { id: 'Winner', label: 'Penetapan Pemenang' }
  ];

  const getStageStatus = (stageId) => {
    if (!currentProposal) return 'upcoming';
    const status = (currentProposal.statusLomba || 'submitted').toLowerCase();

    if (stageId === 'Draft') return 'completed';
    if (stageId === 'Submitted') {
      return status !== 'draft' ? 'completed' : 'current';
    }
    if (stageId === 'Screening') {
      if (status === 'draft') return 'upcoming';
      if (status === 'submitted') return 'current';
      if (status === 'screening') return 'current';
      return 'completed';
    }
    if (stageId === 'Review') {
      if (status === 'review') return 'current';
      if (status.includes('finalis') || status.includes('pemenang') || status.includes('gold') || status.includes('silver')) return 'completed';
      return 'upcoming';
    }
    if (stageId === 'Finalis') {
      if (status === 'finalis') return 'current';
      if (status.includes('pemenang') || status.includes('gold') || status.includes('silver')) return 'completed';
      return 'upcoming';
    }
    if (stageId === 'Winner') {
      if (status.includes('pemenang') || status.includes('gold') || status.includes('silver')) return 'completed';
      if (status.includes('tidak lolos')) return 'rejected';
      return 'upcoming';
    }
    return 'upcoming';
  };

  const handleSendClarification = () => {
    if (!clarificationText.trim()) {
      showToast('Harap tuliskan penjelasan klarifikasi Anda.', 'warning');
      return;
    }

    logAudit('SUBMIT_CLARIFICATION', 'Monitoring Status', 'Proposal', currentProposal.id, {}, { response: clarificationText });
    showToast('Tanggapan klarifikasi berhasil dikirimkan ke Tim Reviewer Compliance.', 'success', 'Klarifikasi Terkirim');
    setClarificationModal(false);
    setClarificationText('');
  };

  return (
    <div className="page-wrapper" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      
      {/* Header & Proposal Selector */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Activity size={24} color="var(--brand-blue)" />
            <h1 style={{ fontSize: '1.625rem', fontWeight: 800 }}>Monitoring Status Submission</h1>
          </div>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Pantau perkembangan tahapan, feedback reviewer, dan kelengkapan dokumen proposal Anda secara real-time.
          </p>
        </div>

        {/* Proposal Dropdown Selector (Hanya proposal milik tim sendiri jika inovator) */}
        {displayedProposals.length > 0 && (
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: '#FFFFFF', padding: '0.4rem 0.75rem', borderRadius: 'var(--radius-md)', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
            <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-secondary)' }}>
              {isInnovatorRole ? 'Proposal Tim Anda:' : 'Pilih Proposal:'}
            </span>
            <select
              value={currentProposal?.id || ''}
              onChange={(e) => setSelectedProposalId(e.target.value)}
              className="form-control"
              style={{ padding: '0.35rem 0.65rem', fontWeight: 700, color: 'var(--brand-blue)', width: 'auto' }}
            >
              {displayedProposals.map(p => (
                <option key={p.id} value={p.id}>{p.kode} — {p.judul.substring(0, 45)}...</option>
              ))}
            </select>
          </div>
        )}
      </div>

      {currentProposal ? (
        <>
          {/* Proposal Summary Card */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', backgroundColor: '#FFFFFF' }}>
            <div style={{ display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', marginBottom: '0.5rem' }}>
                  <span style={{ fontSize: '0.8125rem', fontWeight: 800, color: 'var(--brand-blue)', backgroundColor: 'var(--brand-blue-light)', padding: '0.2rem 0.6rem', borderRadius: 'var(--radius-xs)' }}>
                    {currentProposal.kode}
                  </span>
                  <StatusBadge status={currentProposal.statusLomba} />
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                    Terakhir diperbarui: {new Date(currentProposal.updatedAt).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric', hour: '2-digit', minute: '2-digit' })}
                  </span>
                </div>
                <h2 style={{ fontSize: '1.35rem', fontWeight: 800, color: 'var(--text-primary)', lineHeight: 1.35 }}>
                  {currentProposal.judul}
                </h2>
              </div>

              {/* Completeness Meter */}
              <div style={{ textAlign: 'right', minWidth: '160px' }}>
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>Kelengkapan Berkas</span>
                <div style={{ fontSize: '1.5rem', fontWeight: 800, color: currentProposal.completeness === 100 ? '#10B981' : '#F59E0B', fontFamily: 'var(--font-heading)' }}>
                  {currentProposal.completeness}%
                </div>
                <div style={{ width: '100%', height: '6px', backgroundColor: '#E2E8F0', borderRadius: '3px', overflow: 'hidden', marginTop: '0.25rem' }}>
                  <div style={{ width: `${currentProposal.completeness}%`, height: '100%', backgroundColor: currentProposal.completeness === 100 ? '#10B981' : '#F59E0B' }} />
                </div>
              </div>
            </div>

            {/* Inovator & Unit info */}
            <div style={{ display: 'flex', gap: '1.5rem', flexWrap: 'wrap', fontSize: '0.8125rem', color: 'var(--text-secondary)', borderTop: '1px solid var(--border-light)', paddingTop: '0.85rem' }}>
              <div><strong>Tim Inovator:</strong> {currentProposal.inovator}</div>
              <div><strong>Unit Pengusul:</strong> {currentProposal.unitPengusul}</div>
              <div><strong>Tema / Kategori:</strong> {currentProposal.tema} ({currentProposal.kategori})</div>
            </div>
          </div>

          {/* Stepper Timeline Visual (PRD Line 348) */}
          <div className="card">
            <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '1.5rem' }}>
              Alur Tahapan Lomba (Visual Stepper)
            </h3>

            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', position: 'relative', overflowX: 'auto', padding: '0.5rem 0' }}>
              {stages.map((stage, idx) => {
                const stageStatus = getStageStatus(stage.id);
                const isCompleted = stageStatus === 'completed';
                const isCurrent = stageStatus === 'current';
                const isRejected = stageStatus === 'rejected';

                let circleBg = '#F1F5F9';
                let circleColor = '#94A3B8';
                let borderStyle = '1px solid #CBD5E1';

                if (isCompleted) {
                  circleBg = '#10B981';
                  circleColor = '#FFFFFF';
                  borderStyle = 'none';
                } else if (isCurrent) {
                  circleBg = 'var(--brand-blue)';
                  circleColor = '#FFFFFF';
                  borderStyle = 'none';
                } else if (isRejected) {
                  circleBg = '#EF4444';
                  circleColor = '#FFFFFF';
                  borderStyle = 'none';
                }

                return (
                  <div
                    key={stage.id}
                    style={{
                      display: 'flex',
                      flexDirection: 'column',
                      alignItems: 'center',
                      position: 'relative',
                      zIndex: 2,
                      minWidth: '120px',
                      textAlign: 'center'
                    }}
                  >
                    <div
                      style={{
                        width: '38px',
                        height: '38px',
                        borderRadius: '50%',
                        backgroundColor: circleBg,
                        color: circleColor,
                        border: borderStyle,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        fontWeight: 800,
                        fontSize: '0.875rem',
                        marginBottom: '0.6rem',
                        boxShadow: isCurrent ? '0 0 0 4px rgba(0, 82, 204, 0.2)' : 'none',
                        transition: 'all 0.2s'
                      }}
                    >
                      {isCompleted ? <CheckCircle2 size={20} /> : idx + 1}
                    </div>

                    <div style={{
                      fontSize: '0.78125rem',
                      fontWeight: isCurrent ? 800 : 600,
                      color: isCurrent ? 'var(--brand-blue)' : isCompleted ? '#0F172A' : '#94A3B8',
                      maxWidth: '110px'
                    }}>
                      {stage.label}
                    </div>

                    <div style={{ fontSize: '0.6875rem', color: isCurrent ? '#0052CC' : '#94A3B8', marginTop: '0.15rem' }}>
                      {isCompleted ? 'Selesai' : isCurrent ? 'Sedang Berjalan' : 'Belum Mulai'}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Feedback & Compliance Alert Banner if Flagged (PRD Line 351-354) */}
          {currentProposal.similarityFlagReason && (
            <div style={{
              backgroundColor: '#FFFBEB',
              border: '1px solid #FDE68A',
              borderRadius: 'var(--radius-md)',
              padding: '1.25rem 1.5rem',
              display: 'flex',
              alignItems: 'flex-start',
              justifyContent: 'space-between',
              gap: '1rem',
              boxShadow: 'var(--shadow-sm)'
            }}>
              <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.85rem' }}>
                <ShieldAlert size={24} color="#D97706" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div>
                  <h4 style={{ fontSize: '0.9375rem', fontWeight: 800, color: '#92400E' }}>
                    Pemberitahuan Tim Reviewer Compliance
                  </h4>
                  <p style={{ fontSize: '0.8125rem', color: '#B45309', marginTop: '0.35rem', lineHeight: 1.5 }}>
                    {currentProposal.similarityFlagReason}
                  </p>
                  <div style={{ fontSize: '0.75rem', color: '#92400E', marginTop: '0.5rem', fontWeight: 600 }}>
                    Batas waktu tanggapan: <strong>16 Februari 2026, 17:00 WIB</strong>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setClarificationModal(true)}
                className="btn btn-primary btn-sm"
                style={{ flexShrink: 0 }}
              >
                <MessageSquare size={14} />
                <span>Kirim Tanggapan / Klarifikasi</span>
              </button>
            </div>
          )}

          {/* 2-Column Grid: Event Log & Checklist Dokumen */}
          <div className="responsive-grid-2-1">
            
            {/* Event Log (PRD Line 349) */}
            <div className="card">
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700, marginBottom: '1.25rem' }}>
                Riwayat Aktivitas & Event Log (Transparan)
              </h3>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {currentEvents.length === 0 ? (
                  <div style={{ padding: '2rem', textAlign: 'center', color: 'var(--text-muted)', fontSize: '0.8125rem' }}>
                    Belum ada log catatan untuk proposal ini.
                  </div>
                ) : (
                  currentEvents.map((evt, idx) => (
                    <div
                      key={evt.id || idx}
                      style={{
                        display: 'flex',
                        alignItems: 'flex-start',
                        gap: '1rem',
                        position: 'relative',
                        paddingBottom: idx < currentEvents.length - 1 ? '1rem' : 0,
                        borderBottom: idx < currentEvents.length - 1 ? '1px solid var(--border-light)' : 'none'
                      }}
                    >
                      <div style={{
                        width: '32px',
                        height: '32px',
                        borderRadius: '50%',
                        backgroundColor: '#EFF6FF',
                        color: 'var(--brand-blue)',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        flexShrink: 0
                      }}>
                        <Clock size={16} />
                      </div>

                      <div style={{ flex: 1 }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                          <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--text-primary)' }}>
                            {evt.statusTo}
                          </span>
                          <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                            {evt.timestamp}
                          </span>
                        </div>

                        <div style={{ fontSize: '0.78125rem', color: 'var(--text-secondary)', marginTop: '0.25rem', lineHeight: 1.5 }}>
                          {evt.noteUser}
                        </div>

                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '0.35rem' }}>
                          Pelaksana: <strong>{evt.actor}</strong>
                        </div>
                      </div>
                    </div>
                  ))
                )}
              </div>
            </div>

            {/* Checklist Dokumen Proposal (PRD Line 350) */}
            <div className="card">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
                <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>
                  Status Dokumen
                </h3>
                <span style={{ fontSize: '0.7rem', color: '#166534', backgroundColor: '#DCFCE7', padding: '0.15rem 0.45rem', borderRadius: '9999px', fontWeight: 700 }}>
                  Anti-Screenshot Aktif
                </span>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem' }}>
                {currentProposal.files.map(file => (
                  <div
                    key={file.id}
                    style={{
                      padding: '0.85rem',
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: '#F8FAFC',
                      border: '1px solid var(--border-light)',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                      <FileText size={18} color="var(--brand-blue)" />
                      <div>
                        <div style={{ fontSize: '0.78125rem', fontWeight: 600, color: 'var(--text-primary)' }}>
                          {file.nama}
                        </div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                          {file.jenis} • {file.ukuran} • {file.version}
                        </div>
                      </div>
                    </div>

                    <button
                      onClick={() => {
                        setPreviewProposal(currentProposal);
                        setPreviewFile(file);
                      }}
                      className="btn btn-outline btn-sm"
                      style={{ padding: '0.25rem 0.6rem', fontSize: '0.725rem' }}
                      title="Lihat Naskah Terproteksi"
                    >
                      <Eye size={12} />
                      <span>Preview</span>
                    </button>
                  </div>
                ))}
              </div>
            </div>

          </div>
        </>
      ) : (
        <div className="card" style={{ textAlign: 'center', padding: '3.5rem 2rem', display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '1rem' }}>
          <div style={{ padding: '1rem', backgroundColor: '#EFF6FF', borderRadius: '50%', color: 'var(--brand-blue)' }}>
            <FileText size={40} />
          </div>
          <h3 style={{ fontSize: '1.25rem', fontWeight: 800, color: 'var(--text-primary)' }}>
            Belum Ada Proposal Terdaftar
          </h3>
          <p style={{ color: 'var(--text-secondary)', maxWidth: '480px', fontSize: '0.875rem', lineHeight: 1.5 }}>
            Sebagai Inovator, Anda hanya memiliki hak akses untuk memantau proposal yang diajukan oleh tim Anda sendiri ({currentUser?.name || 'Inovator'}).
          </p>
          <button
            onClick={() => setActivePage('submit-proposal')}
            className="btn btn-primary btn-sm"
            style={{ marginTop: '0.5rem' }}
          >
            <span>Ajukan Proposal Baru</span>
          </button>
        </div>
      )}

      {/* Protected Document Viewer Modal */}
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

      {/* Modal Klarifikasi Inovator */}
      {clarificationModal && (
        <Modal
          isOpen={clarificationModal}
          onClose={() => setClarificationModal(false)}
          title="Kirim Tanggapan Klarifikasi Inovasi"
          footer={
            <>
              <button onClick={() => setClarificationModal(false)} className="btn btn-secondary btn-sm">Batal</button>
              <button onClick={handleSendClarification} className="btn btn-primary btn-sm">
                <Send size={14} />
                <span>Kirimkan ke Reviewer</span>
              </button>
            </>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.8125rem' }}>
            <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.5, backgroundColor: '#F8FAFC', padding: '0.85rem', borderRadius: 'var(--radius-sm)' }}>
              <strong>Catatan Permintaan Reviewer:</strong>
              <div style={{ marginTop: '0.25rem', color: '#92400E' }}>
                {currentProposal?.similarityFlagReason || 'Mohon jelaskan diferensiasi dan orisinalitas metodologi dibanding proposal terdahulu.'}
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">
                Tanggapan / Penjelasan Anda <span className="required">*</span>
              </label>
              <textarea
                className="form-control"
                rows={4}
                placeholder="Jelaskan secara rinci aspek kebaruan, perbedaan teknologi, atau perbaikan metodologi yang Anda terapkan..."
                value={clarificationText}
                onChange={(e) => setClarificationText(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Unggah Dokumen Tambahan / Revisi (Opsional)</label>
              <input
                type="file"
                className="form-control"
                onChange={(e) => setRevisionFile(e.target.files[0])}
              />
            </div>
          </div>
        </Modal>
      )}

    </div>
  );
};
