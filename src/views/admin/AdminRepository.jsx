import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { StatCard } from '../../components/common/StatCard';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Modal } from '../../components/common/Modal';
import { 
  Database, 
  Search, 
  Filter, 
  Download, 
  Eye, 
  Edit3, 
  ShieldCheck, 
  Lock, 
  Globe, 
  Archive, 
  FileSpreadsheet, 
  Plus, 
  Activity, 
  CheckCircle2, 
  AlertCircle,
  MoreVertical,
  SlidersHorizontal,
  ChevronDown
} from 'lucide-react';

export const AdminRepository = () => {
  const { 
    proposals, 
    updateProposal, 
    updateProposalVisibility, 
    logAudit, 
    showToast,
    setActivePage,
    setSelectedProposalId,
    currentRole
  } = useApp();

  // Role check: Admin PSP tidak boleh akses review compliance
  const isReviewerOrAdminIT = currentRole === 'reviewer' || currentRole === 'admin_it' || currentRole === 'superadmin';

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedYear, setSelectedYear] = useState('ALL');
  const [selectedTema, setSelectedTema] = useState('ALL');
  const [selectedUnit, setSelectedUnit] = useState('ALL');
  const [selectedStatusLomba, setSelectedStatusLomba] = useState('ALL');
  const [selectedStatusImp, setSelectedStatusImp] = useState('ALL');
  const [selectedVisibility, setSelectedVisibility] = useState('ALL');

  // Selected Proposal for Details/Edit
  const [detailModalProposal, setDetailModalProposal] = useState(null);
  const [editModalProposal, setEditModalProposal] = useState(null);
  const [bulkActionModal, setBulkActionModal] = useState(false);
  const [selectedRows, setSelectedRows] = useState([]);

  // KPIs
  const totalProposals = proposals.length;
  const totalFiles = proposals.reduce((acc, p) => acc + (p.files?.length || 0), 0);
  const totalWinners = proposals.filter(p => (p.statusLomba || '').includes('Pemenang') || (p.statusLomba || '').includes('Gold') || (p.statusLomba || '').includes('Silver')).length;
  const totalImplemented = proposals.filter(p => p.statusImplementasi === 'Rollout' || p.statusImplementasi === 'Completed').length;
  const totalReplicated = proposals.filter(p => p.statusImplementasi === 'Replicated').length;
  const totalIncomplete = proposals.filter(p => (p.completeness || 100) < 100).length;

  // Filtered Proposals
  const filteredProposals = useMemo(() => {
    return proposals.filter(p => {
      const judul = p.judul || '';
      const kode = p.kode || '';
      const inovator = p.inovator || '';
      const unit = p.unitPengusul || '';
      const statusLomba = p.statusLomba || '';
      const statusImp = p.statusImplementasi || '';
      const vis = p.visibility || 'Public Approved';

      const matchSearch = 
        judul.toLowerCase().includes(searchQuery.toLowerCase()) ||
        kode.toLowerCase().includes(searchQuery.toLowerCase()) ||
        inovator.toLowerCase().includes(searchQuery.toLowerCase()) ||
        unit.toLowerCase().includes(searchQuery.toLowerCase());

      const matchYear = selectedYear === 'ALL' || String(p.tahun) === selectedYear;
      const matchTema = selectedTema === 'ALL' || p.tema === selectedTema;
      const matchUnit = selectedUnit === 'ALL' || unit === selectedUnit;
      const matchStatusLomba = selectedStatusLomba === 'ALL' || statusLomba.includes(selectedStatusLomba);
      const matchStatusImp = selectedStatusImp === 'ALL' || statusImp === selectedStatusImp;
      const matchVisibility = selectedVisibility === 'ALL' || vis === selectedVisibility;

      return matchSearch && matchYear && matchTema && matchUnit && matchStatusLomba && matchStatusImp && matchVisibility;
    });
  }, [proposals, searchQuery, selectedYear, selectedTema, selectedUnit, selectedStatusLomba, selectedStatusImp, selectedVisibility]);

  // Export CSV Handler
  const handleExportCSV = () => {
    const headers = ["ID/Kode", "Tahun", "Judul Proposal", "Unit Pengusul", "Tema", "Kategori", "Inovator", "Status Lomba", "Status Implementasi", "Visibilitas", "Kelengkapan (%)"];
    const rows = filteredProposals.map(p => [
      `"${p.kode}"`,
      p.tahun,
      `"${p.judul.replace(/"/g, '""')}"`,
      `"${p.unitPengusul}"`,
      `"${p.tema}"`,
      `"${p.kategori}"`,
      `"${p.inovator}"`,
      `"${p.statusLomba}"`,
      `"${p.statusImplementasi}"`,
      `"${p.visibility}"`,
      p.completeness
    ]);

    const csvContent = "data:text/csv;charset=utf-8," + [headers.join(","), ...rows.map(e => e.join(","))].join("\n");
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `Rekap_Repository_IAKA_${new Date().toISOString().substring(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    logAudit('EXPORT_REPOSITORY_CSV', 'Repository Admin', 'ProposalList', 'ALL', {}, { count: filteredProposals.length });
    showToast(`Berhasil mengekspor ${filteredProposals.length} data ke CSV.`, 'success', 'Export Selesai');
  };

  const handleSelectAll = (e) => {
    if (e.target.checked) {
      setSelectedRows(filteredProposals.map(p => p.id));
    } else {
      setSelectedRows([]);
    }
  };

  const handleRowSelect = (id) => {
    if (selectedRows.includes(id)) {
      setSelectedRows(selectedRows.filter(r => r !== id));
    } else {
      setSelectedRows([...selectedRows, id]);
    }
  };

  const handleBulkVisibilityChange = (newVis) => {
    selectedRows.forEach(id => {
      updateProposalVisibility(id, newVis);
    });
    showToast(`Visibilitas ${selectedRows.length} proposal diubah menjadi "${newVis}"`, 'success');
    setSelectedRows([]);
    setBulkActionModal(false);
  };

  return (
    <div className="page-wrapper" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      
      {/* Page Title & Actions */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Database size={24} color="var(--brand-blue)" />
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Master Repository Innovation & Kaizen</h1>
          </div>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Pusat kendali komprehensif repositori proposal inovasi, status kelengkapan, hak publikasi, dan implementasi PERURI.
          </p>
        </div>

        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
          <button onClick={handleExportCSV} className="btn btn-secondary btn-sm">
            <FileSpreadsheet size={15} color="#10B981" />
            <span>Ekspor CSV / Excel</span>
          </button>
          <button 
            onClick={() => setActivePage('submit-proposal')} 
            className="btn btn-primary btn-sm"
          >
            <Plus size={15} />
            <span>Input Proposal Baru</span>
          </button>
        </div>
      </div>

      {/* KPI Cards (PRD Line 374) */}
      <div className="grid-4">
        <StatCard
          title="Total Proposal"
          value={totalProposals}
          subtitle="Tercatat di sistem"
          icon={Database}
          color="blue"
        />
        <StatCard
          title="Pemenang IAKA"
          value={totalWinners}
          subtitle="Gold, Silver, Bronze"
          icon={CheckCircle2}
          color="violet"
        />
        <StatCard
          title="Replikasi & Rollout"
          value={`${totalImplemented + totalReplicated}`}
          subtitle={`${totalReplicated} direplikasi lintas unit`}
          icon={Activity}
          color="emerald"
        />
        <StatCard
          title="Perlu Tindakan / Draft"
          value={totalIncomplete}
          subtitle="Berkas belum 100%"
          icon={AlertCircle}
          color="amber"
        />
      </div>

      {/* 2-Column: Main Table (Left) + Quick Insight Panel (Right) */}
      <div className="responsive-grid-3-1">
        
        {/* Main Content Area */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          {/* Advanced Filter Toolbar (PRD Line 373) */}
          <div className="card" style={{ padding: '1.25rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            {/* Search Input */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: '#F8FAFC', padding: '0.5rem 0.85rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-medium)' }}>
              <Search size={18} color="var(--text-muted)" />
              <input
                type="text"
                placeholder="Cari kode proposal, judul, unit, tim inovator..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                style={{ flex: 1, border: 'none', background: 'transparent', outline: 'none', fontSize: '0.875rem' }}
              />
              {searchQuery && (
                <button onClick={() => setSearchQuery('')} style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  Clear
                </button>
              )}
            </div>

            {/* Filter Dropdowns Grid */}
            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(150px, 1fr))', gap: '0.75rem' }}>
              <div>
                <label style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '0.25rem' }}>Tahun</label>
                <select value={selectedYear} onChange={(e) => setSelectedYear(e.target.value)} className="form-control" style={{ padding: '0.4rem', fontSize: '0.8125rem' }}>
                  <option value="ALL">Semua Tahun</option>
                  <option value="2026">2026</option>
                  <option value="2025">2025</option>
                  <option value="2024">2024</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '0.25rem' }}>Tema</label>
                <select value={selectedTema} onChange={(e) => setSelectedTema(e.target.value)} className="form-control" style={{ padding: '0.4rem', fontSize: '0.8125rem' }}>
                  <option value="ALL">Semua Tema</option>
                  <option value="Digitalisasi & Otomasi">Digitalisasi & Otomasi</option>
                  <option value="Smart Security & High-Tech">Smart Security</option>
                  <option value="Efisiensi Biaya & Green Industry">Green Industry</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '0.25rem' }}>Status Lomba</label>
                <select value={selectedStatusLomba} onChange={(e) => setSelectedStatusLomba(e.target.value)} className="form-control" style={{ padding: '0.4rem', fontSize: '0.8125rem' }}>
                  <option value="ALL">Semua Status Lomba</option>
                  <option value="Draft">Draft</option>
                  <option value="Submitted">Submitted</option>
                  <option value="Screening">Screening</option>
                  <option value="Review">Review</option>
                  <option value="Finalis">Finalis</option>
                  <option value="Pemenang">Pemenang</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '0.25rem' }}>Status Implementasi</label>
                <select value={selectedStatusImp} onChange={(e) => setSelectedStatusImp(e.target.value)} className="form-control" style={{ padding: '0.4rem', fontSize: '0.8125rem' }}>
                  <option value="ALL">Semua Implementasi</option>
                  <option value="Planned">Planned</option>
                  <option value="Pilot">Pilot</option>
                  <option value="Rollout">Rollout</option>
                  <option value="Replicated">Replicated</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '0.7rem', fontWeight: 700, color: 'var(--text-muted)', display: 'block', marginBottom: '0.25rem' }}>Hak Publikasi</label>
                <select value={selectedVisibility} onChange={(e) => setSelectedVisibility(e.target.value)} className="form-control" style={{ padding: '0.4rem', fontSize: '0.8125rem' }}>
                  <option value="ALL">Semua Visibilitas</option>
                  <option value="Public Approved">Public Approved</option>
                  <option value="Internal Only">Internal Only</option>
                </select>
              </div>
            </div>
          </div>

          {/* Bulk Actions Bar if items selected */}
          {selectedRows.length > 0 && (
            <div style={{
              backgroundColor: 'var(--brand-blue-light)',
              border: '1px solid var(--brand-blue)',
              borderRadius: 'var(--radius-sm)',
              padding: '0.75rem 1.25rem',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              animation: 'fadeIn 0.2s ease-out'
            }}>
              <span style={{ fontSize: '0.8125rem', fontWeight: 700, color: 'var(--brand-blue)' }}>
                {selectedRows.length} proposal dipilih untuk aksi massal
              </span>
              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  onClick={() => handleBulkVisibilityChange('Public Approved')}
                  className="btn btn-primary btn-sm"
                >
                  <Globe size={13} />
                  <span>Set Public Approved</span>
                </button>
                <button
                  onClick={() => handleBulkVisibilityChange('Internal Only')}
                  className="btn btn-secondary btn-sm"
                >
                  <Lock size={13} />
                  <span>Set Internal Only</span>
                </button>
              </div>
            </div>
          )}

          {/* Master Table (PRD Lines 376-387) */}
          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th style={{ width: '40px' }}>
                    <input
                      type="checkbox"
                      checked={selectedRows.length === filteredProposals.length && filteredProposals.length > 0}
                      onChange={handleSelectAll}
                    />
                  </th>
                  <th>Kode & Tahun</th>
                  <th>Judul Proposal</th>
                  <th>Unit Pengusul</th>
                  <th>Status Lomba</th>
                  <th>Implementasi</th>
                  <th>Visibilitas</th>
                  <th style={{ textAlign: 'right' }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredProposals.length === 0 ? (
                  <tr>
                    <td colSpan={8} style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                      Tidak ada proposal yang sesuai dengan filter.
                    </td>
                  </tr>
                ) : (
                  filteredProposals.map(item => {
                    const isSelected = selectedRows.includes(item.id);

                    return (
                      <tr key={item.id} style={{ backgroundColor: isSelected ? '#EFF6FF' : 'transparent' }}>
                        <td>
                          <input
                            type="checkbox"
                            checked={isSelected}
                            onChange={() => handleRowSelect(item.id)}
                          />
                        </td>
                        <td>
                          <div style={{ fontWeight: 700, color: 'var(--brand-blue)', fontSize: '0.8125rem' }}>
                            {item.kode}
                          </div>
                          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                            Tahun {item.tahun}
                          </div>
                        </td>
                        <td style={{ maxWidth: '300px' }}>
                          <div style={{ fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.35 }}>
                            {item.judul}
                          </div>
                          <div style={{ fontSize: '0.725rem', color: 'var(--text-muted)', marginTop: '0.15rem' }}>
                            {item.tema} • {item.kategori}
                          </div>
                        </td>
                        <td>
                          <div style={{ fontSize: '0.8125rem' }}>{item.unitPengusul}</div>
                          <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>{item.inovator}</div>
                        </td>
                        <td><StatusBadge status={item.statusLomba} /></td>
                        <td><StatusBadge status={item.statusImplementasi} /></td>
                        <td>
                          <button
                            onClick={() => updateProposalVisibility(item.id, item.visibility === 'Public Approved' ? 'Internal Only' : 'Public Approved')}
                            style={{
                              display: 'inline-flex',
                              alignItems: 'center',
                              gap: '0.3rem',
                              padding: '0.2rem 0.5rem',
                              borderRadius: 'var(--radius-full)',
                              fontSize: '0.725rem',
                              fontWeight: 700,
                              backgroundColor: item.visibility === 'Public Approved' ? '#ECFDF5' : '#F1F5F9',
                              color: item.visibility === 'Public Approved' ? '#065F46' : '#475569',
                              border: `1px solid ${item.visibility === 'Public Approved' ? '#A7F3D0' : '#E2E8F0'}`,
                              cursor: 'pointer'
                            }}
                            title="Klik untuk mengubah visibilitas"
                          >
                            {item.visibility === 'Public Approved' ? <Globe size={11} /> : <Lock size={11} />}
                            <span>{item.visibility}</span>
                          </button>
                        </td>
                        <td style={{ textAlign: 'right' }}>
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.35rem' }}>
                            <button
                              onClick={() => setDetailModalProposal(item)}
                              className="btn btn-outline btn-sm"
                              title="Lihat Detail Record"
                            >
                              <Eye size={13} />
                            </button>
                            <button
                              onClick={() => setEditModalProposal({ ...item })}
                              className="btn btn-secondary btn-sm"
                              title="Edit Metadata"
                            >
                              <Edit3 size={13} />
                            </button>
                            {isReviewerOrAdminIT && (
                              <button
                                onClick={() => {
                                  setSelectedProposalId(item.id);
                                  setActivePage('compliance');
                                }}
                                className="btn btn-outline btn-sm"
                                title="Kirim ke Compliance / Similarity"
                              >
                                <ShieldCheck size={13} color="var(--brand-violet)" />
                              </button>
                            )}
                          </div>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Quick Insight Panel (PRD Line 388) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
          
          {/* Top Download Insight */}
          <div className="card">
            <h4 style={{ fontSize: '0.875rem', fontWeight: 700, marginBottom: '0.75rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <Download size={16} color="var(--brand-blue)" />
              <span>Top Download Internal</span>
            </h4>
            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
              {[
                { title: 'Kaizen Ink Recovery Loop', count: 310, code: 'IAKA-2025-028' },
                { title: 'Smart Micro-Hologram Interlock', count: 235, code: 'IAKA-2025-012' },
                { title: 'AI Inspeksi Visual Uang Kertas', count: 142, code: 'IAKA-2026-001' }
              ].map((item, idx) => (
                <div key={idx} style={{ fontSize: '0.78125rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.4rem' }}>
                  <div style={{ fontWeight: 600, color: 'var(--text-primary)' }}>{item.title}</div>
                  <div style={{ display: 'flex', justifyContent: 'space-between', color: 'var(--text-muted)', fontSize: '0.7rem', marginTop: '0.15rem' }}>
                    <span>{item.code}</span>
                    <strong style={{ color: 'var(--brand-blue)' }}>{item.count} unduhan</strong>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Compliance Need Action */}
          <div className="card" style={{ backgroundColor: '#FFFBEB', border: '1px solid #FDE68A' }}>
            <h4 style={{ fontSize: '0.875rem', fontWeight: 700, color: '#92400E', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
              <ShieldCheck size={16} color="#D97706" />
              <span>Perlu Review Compliance</span>
            </h4>
            <p style={{ fontSize: '0.75rem', color: '#B45309', lineHeight: 1.5, marginBottom: '0.75rem' }}>
              Terdapat 1 proposal 2026 dengan indikasi similarity tinggi (78%) terhadap arsip 2024.
            </p>
            {isReviewerOrAdminIT ? (
              <button
                onClick={() => setActivePage('compliance')}
                className="btn btn-primary btn-sm"
                style={{ width: '100%', fontSize: '0.75rem', padding: '0.4rem' }}
              >
                Periksa Compliance & Similarity
              </button>
            ) : (
              <div style={{
                backgroundColor: '#FEF3C7',
                border: '1px solid #FDE68A',
                padding: '0.45rem 0.65rem',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.725rem',
                color: '#92400E',
                display: 'flex',
                alignItems: 'center',
                gap: '0.4rem'
              }}>
                <Lock size={12} color="#D97706" />
                <span>Ditugaskan ke Tim Reviewer Compliance</span>
              </div>
            )}
          </div>

        </div>

      </div>

      {/* Modal Detail Admin Record */}
      {detailModalProposal && (
        <Modal
          isOpen={!!detailModalProposal}
          onClose={() => setDetailModalProposal(null)}
          title={`Detail Record Admin: ${detailModalProposal.kode}`}
          maxWidth="720px"
          footer={
            <button onClick={() => setDetailModalProposal(null)} className="btn btn-secondary btn-sm">
              Tutup
            </button>
          }
        >
          <div style={{ fontSize: '0.8125rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div>
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.35rem' }}>
                <StatusBadge status={detailModalProposal.statusLomba} />
                <StatusBadge status={detailModalProposal.statusImplementasi} />
                <span style={{ fontSize: '0.75rem', fontWeight: 600, color: 'var(--text-muted)' }}>{detailModalProposal.visibility}</span>
              </div>
              <h3 style={{ fontSize: '1.15rem', fontWeight: 800 }}>{detailModalProposal.judul}</h3>
            </div>

            <div className="form-row-2" style={{ backgroundColor: '#F8FAFC', padding: '0.75rem', borderRadius: 'var(--radius-sm)' }}>
              <div><strong>Unit Pengusul:</strong> {detailModalProposal.unitPengusul}</div>
              <div><strong>Unit Penerap:</strong> {detailModalProposal.unitPenerap}</div>
              <div><strong>Inovator:</strong> {detailModalProposal.inovator}</div>
              <div><strong>Tema / Kategori:</strong> {detailModalProposal.tema} ({detailModalProposal.kategori})</div>
            </div>

            <div>
              <strong>Ringkasan:</strong>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.2rem', lineHeight: 1.5 }}>{detailModalProposal.ringkasan}</p>
            </div>

            <div>
              <strong>Cost-Benefit:</strong>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.2rem' }}>{detailModalProposal.costBenefit}</p>
            </div>

            <div>
              <strong>Dokumen Terdaftar ({detailModalProposal.files.length}):</strong>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem', marginTop: '0.35rem' }}>
                {detailModalProposal.files.map(f => (
                  <div key={f.id} style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', backgroundColor: '#F1F5F9', padding: '0.5rem 0.75rem', borderRadius: '4px' }}>
                    <span>{f.nama} ({f.jenis} - {f.ukuran})</span>
                    <span style={{ fontSize: '0.7rem', fontWeight: 700, color: f.visibility === 'Public Approved' ? '#10B981' : '#64748B' }}>{f.visibility}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* Modal Edit Metadata (PRD Line 395) */}
      {editModalProposal && (
        <Modal
          isOpen={!!editModalProposal}
          onClose={() => setEditModalProposal(null)}
          title={`Edit Metadata Proposal: ${editModalProposal.kode}`}
          maxWidth="680px"
          footer={
            <>
              <button onClick={() => setEditModalProposal(null)} className="btn btn-secondary btn-sm">Batal</button>
              <button
                onClick={() => {
                  updateProposal(editModalProposal.id, {
                    judul: editModalProposal.judul,
                    tema: editModalProposal.tema,
                    kategori: editModalProposal.kategori,
                    statusLomba: editModalProposal.statusLomba,
                    statusImplementasi: editModalProposal.statusImplementasi,
                    visibility: editModalProposal.visibility
                  });
                  setEditModalProposal(null);
                }}
                className="btn btn-primary btn-sm"
              >
                Simpan Perubahan Metadata
              </button>
            </>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div className="form-group">
              <label className="form-label">Judul Proposal</label>
              <input
                type="text"
                className="form-control"
                value={editModalProposal.judul}
                onChange={(e) => setEditModalProposal({ ...editModalProposal, judul: e.target.value })}
              />
            </div>

            <div className="form-row-2">
              <div className="form-group">
                <label className="form-label">Status Lomba</label>
                <select
                  className="form-control"
                  value={editModalProposal.statusLomba}
                  onChange={(e) => setEditModalProposal({ ...editModalProposal, statusLomba: e.target.value })}
                >
                  <option value="Draft">Draft</option>
                  <option value="Submitted">Submitted</option>
                  <option value="Screening">Screening</option>
                  <option value="Review">Review</option>
                  <option value="Finalis">Finalis</option>
                  <option value="Pemenang (Gold)">Pemenang (Gold)</option>
                  <option value="Pemenang (Silver)">Pemenang (Silver)</option>
                  <option value="Pemenang (Bronze)">Pemenang (Bronze)</option>
                  <option value="Tidak Lolos">Tidak Lolos</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">Status Implementasi</label>
                <select
                  className="form-control"
                  value={editModalProposal.statusImplementasi}
                  onChange={(e) => setEditModalProposal({ ...editModalProposal, statusImplementasi: e.target.value })}
                >
                  <option value="Planned">Planned</option>
                  <option value="Pilot">Pilot</option>
                  <option value="Rollout">Rollout</option>
                  <option value="Replicated">Replicated</option>
                  <option value="Completed">Completed</option>
                </select>
              </div>
            </div>

            <div className="form-group">
              <label className="form-label">Hak Visibilitas Publik</label>
              <select
                className="form-control"
                value={editModalProposal.visibility}
                onChange={(e) => setEditModalProposal({ ...editModalProposal, visibility: e.target.value })}
              >
                <option value="Public Approved">Public Approved (Muncul di Dashboard Tanpa Login)</option>
                <option value="Internal Only">Internal Only (Hanya Admin / Reviewer)</option>
                <option value="Restricted">Restricted (Kerahasiaan Khusus)</option>
              </select>
            </div>
          </div>
        </Modal>
      )}

    </div>
  );
};
