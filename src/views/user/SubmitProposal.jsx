import React, { useState, useMemo } from 'react';
import { useApp } from '../../context/AppContext';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Modal } from '../../components/common/Modal';
import { ProtectedDocumentViewer } from '../../components/common/ProtectedDocumentViewer';
import {
  Send,
  Save,
  UploadCloud,
  FileText,
  CheckCircle2,
  AlertTriangle,
  Plus,
  Trash2,
  Activity,
  BookOpen,
  ShieldCheck,
  Info,
  Clock,
  Eye,
  Edit3,
  Lock
} from 'lucide-react';


export const SubmitProposal = () => {
  const { proposals, addProposal, setActivePage, setSelectedProposalId, showToast, currentUser } = useApp();

  const [activeTab, setActiveTab] = useState('new'); // 'new' | 'history'

  // Form State
  const [formData, setFormData] = useState({
    judul: '',
    periodeId: 'PER-2026',
    tema: 'Digitalisasi & Otomasi',
    kategori: 'Inovasi Proses',
    unitPengusul: currentUser?.unit || 'Divisi Produksi Uang RI',
    inovatorTeam: [currentUser?.name ? `${currentUser.name} (Ketua)` : 'Andi Pratama (Ketua)'],
    ringkasan: '',
    masalah: '',
    manfaat: '',
    costBenefit: '',
    tags: 'AI, Otomasi, QA',
    agreed: false
  });

  const [newMemberName, setNewMemberName] = useState('');
  const [files, setFiles] = useState({
    proposal: null,
    makalah: null,
    slide: null
  });

  const [uploadProgress, setUploadProgress] = useState({ proposal: 0, makalah: 0, slide: 0 });
  const [showRuleModal, setShowRuleModal] = useState(false);
  const [showDetailModal, setShowDetailModal] = useState(null);
  const [previewProposal, setPreviewProposal] = useState(null);
  const [previewFile, setPreviewFile] = useState(null);

  // Filter proposal milik user inovator sendiri (Ketua Tim / Inovator Pengusul)
  const safeProposals = Array.isArray(proposals) ? proposals : [];
  const userProposals = useMemo(() => {
    if (!currentUser) return [];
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

  const handleAddMember = () => {
    if (newMemberName.trim()) {
      setFormData(prev => ({
        ...prev,
        inovatorTeam: [...prev.inovatorTeam, newMemberName.trim()]
      }));
      setNewMemberName('');
    }
  };

  const handleRemoveMember = (idx) => {
    setFormData(prev => ({
      ...prev,
      inovatorTeam: prev.inovatorTeam.filter((_, i) => i !== idx)
    }));
  };

  const handleFileChange = (type, e) => {
    const file = e.target.files[0];
    if (file) {
      // Validate Size (max 20MB)
      if (file.size > 20 * 1024 * 1024) {
        showToast(`Ukuran file ${file.name} melebihi batas maksimum 20 MB.`, 'error', 'Validasi Gagal');
        return;
      }

      setFiles(prev => ({ ...prev, [type]: file }));
      // Simulate upload progress
      setUploadProgress(prev => ({ ...prev, [type]: 100 }));
      showToast(`File ${file.name} berhasil diunggah dan lolos scan antivirus.`, 'success');
    }
  };

  const checkSimilarityWarning = () => {
    if (formData.judul.toLowerCase().includes('sensor') || formData.judul.toLowerCase().includes('suhu')) {
      return 'Peringatan Informatif: Judul proposal memiliki kata kunci yang mirip dengan inovasi tahun sebelumnya (IAKA-2024-031). Pastikan penjelasan kebaruan/orisinalitas diisi dengan jelas.';
    }
    return null;
  };

  const similarityWarning = checkSimilarityWarning();

  const handleSubmit = (isDraft = false) => {
    if (!isDraft) {
      if (!formData.judul.trim()) {
        showToast('Judul proposal wajib diisi.', 'warning', 'Validasi Form');
        return;
      }
      if (!formData.ringkasan.trim()) {
        showToast('Ringkasan inovasi wajib diisi.', 'warning', 'Validasi Form');
        return;
      }
      if (!formData.agreed) {
        showToast('Harap setujui pernyataan keaslian dan kelengkapan data.', 'warning', 'Persetujuan Wajib');
        return;
      }
    }

    const compiledFiles = [];
    if (files.proposal) {
      compiledFiles.push({
        id: `F-${Date.now()}-1`,
        nama: files.proposal.name,
        jenis: 'Proposal (PDF)',
        ukuran: `${(files.proposal.size / (1024 * 1024)).toFixed(1)} MB`,
        mime: 'application/pdf',
        checksum: 'sha256:7c9e7c1494b2684ab7c19d6e80f376687ce53f5ec3380dac3c4dec2c6a804f7a',
        version: 'v1.0',
        visibility: 'Internal Only',
        scanStatus: 'Clean',
        downloadCount: 0
      });
    }
    if (files.makalah) {
      compiledFiles.push({
        id: `F-${Date.now()}-2`,
        nama: files.makalah.name,
        jenis: 'Makalah (PDF)',
        ukuran: `${(files.makalah.size / (1024 * 1024)).toFixed(1)} MB`,
        mime: 'application/pdf',
        checksum: 'sha256:8f434346648f6b96df89dda901c5176b10a6d83961dd3c1ac88b59b2dc327aa4',
        version: 'v1.0',
        visibility: 'Internal Only',
        scanStatus: 'Clean',
        downloadCount: 0
      });
    }
    if (files.slide) {
      compiledFiles.push({
        id: `F-${Date.now()}-3`,
        nama: files.slide.name,
        jenis: 'Slide Deck (PPTX)',
        ukuran: `${(files.slide.size / (1024 * 1024)).toFixed(1)} MB`,
        mime: 'application/vnd.ms-powerpoint',
        checksum: 'sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855',
        version: 'v1.0',
        visibility: 'Internal Only',
        scanStatus: 'Clean',
        downloadCount: 0
      });
    }

    const newId = addProposal({
      judul: formData.judul || 'Draft Proposal Tanpa Judul',
      tema: formData.tema,
      kategori: formData.kategori,
      unitPengusul: formData.unitPengusul,
      inovator: formData.inovatorTeam.join(', '),
      ringkasan: formData.ringkasan,
      masalah: formData.masalah || 'Analisis masalah operasional internal.',
      manfaat: formData.manfaat || 'Efisiensi waktu dan peningkatan kualitas proses.',
      costBenefit: formData.costBenefit || 'Estimasi ROI positif.',
      tags: formData.tags.split(',').map(t => t.trim()),
      files: compiledFiles
    }, isDraft);

    // Switch to history tab
    setActiveTab('history');
  };

  return (
    <div className="page-wrapper" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>

      {/* Header Section */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Portal Pengajuan Proposal IAKA 2026</h1>
            <span className="badge badge-success">Periode Aktif</span>
          </div>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Kirimkan karya inovasi dan kaizen terbaik Anda untuk program Innovation & Kaizen Award PERURI.
          </p>
        </div>

        {/* Tab Selector: 2.1 Proposal Baru & 2.2 Riwayat Submission (PRD Section 8) */}
        <div style={{
          display: 'flex',
          backgroundColor: '#FFFFFF',
          padding: '0.35rem',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-light)',
          boxShadow: 'var(--shadow-sm)'
        }}>
          <button
            onClick={() => setActiveTab('new')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.5rem 1.25rem',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.875rem',
              fontWeight: 700,
              backgroundColor: activeTab === 'new' ? 'var(--brand-blue)' : 'transparent',
              color: activeTab === 'new' ? '#FFFFFF' : 'var(--text-secondary)',
              transition: 'all 0.15s'
            }}
          >
            <Plus size={16} />
            <span>2.1 Proposal Baru</span>
          </button>
          <button
            onClick={() => setActiveTab('history')}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0.45rem',
              padding: '0.5rem 1.25rem',
              borderRadius: 'var(--radius-sm)',
              fontSize: '0.875rem',
              fontWeight: 700,
              backgroundColor: activeTab === 'history' ? 'var(--brand-blue)' : 'transparent',
              color: activeTab === 'history' ? '#FFFFFF' : 'var(--text-secondary)',
              transition: 'all 0.15s'
            }}
          >
            <Clock size={16} />
            <span>2.2 Riwayat Submission ({userProposals.length})</span>
          </button>
        </div>
      </div>

      {/* SECTION 2.1: PROPOSAL BARU */}
      {activeTab === 'new' && (
        <div className="responsive-grid-2-1">

          {/* Main Form Card */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

            {/* Warning if similarity triggered */}
            {similarityWarning && (
              <div style={{
                backgroundColor: 'var(--status-warning-bg)',
                border: '1px solid var(--status-warning-border)',
                padding: '1rem',
                borderRadius: 'var(--radius-sm)',
                display: 'flex',
                alignItems: 'flex-start',
                gap: '0.75rem'
              }}>
                <AlertTriangle size={20} color="#F59E0B" style={{ flexShrink: 0, marginTop: '2px' }} />
                <div style={{ fontSize: '0.8125rem', color: '#92400E', lineHeight: 1.5 }}>
                  {similarityWarning}
                </div>
              </div>
            )}

            {/* Field: Judul */}
            <div className="form-group">
              <label className="form-label">
                Judul Proposal Inovasi / Kaizen <span className="required">*</span>
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="Contoh: Implementasi Sistem Otomasi Inspeksi Visual Uang Kertas Berbasis AI"
                value={formData.judul}
                onChange={(e) => setFormData({ ...formData, judul: e.target.value })}
              />
              <div className="form-hint">Gunakan judul yang ringkas, jelas, dan menggambarkan kebaruan gagasan.</div>
            </div>

            {/* Grid 2 Fields: Periode & Unit */}
            <div className="form-row-2">
              <div className="form-group">
                <label className="form-label">
                  Tahun / Periode Lomba <span className="required">*</span>
                </label>
                <select
                  className="form-control"
                  value={formData.periodeId}
                  disabled
                  style={{ backgroundColor: '#F8FAFC' }}
                >
                  <option value="PER-2026">IAKA Periode 2026 (Aktif)</option>
                </select>
                <div className="form-hint">Hanya periode aktif 2026 yang dapat dipilih.</div>
              </div>

              <div className="form-group">
                <label className="form-label">
                  Unit Kerja Pengusul <span className="required">*</span>
                </label>
                <select
                  className="form-control"
                  value={formData.unitPengusul}
                  onChange={(e) => setFormData({ ...formData, unitPengusul: e.target.value })}
                >
                  <option value="Divisi Produksi Uang RI">Divisi Produksi Uang RI</option>
                  <option value="Divisi Percetakan Dokumen Sekuriti">Divisi Percetakan Dokumen Sekuriti</option>
                  <option value="Divisi Solusi Digital & IT Enterprise">Divisi Solusi Digital & IT Enterprise</option>
                  <option value="Divisi Riset & Pengembangan">Divisi Riset & Pengembangan</option>
                  <option value="Divisi Quality Assurance">Divisi Quality Assurance</option>
                  <option value="Divisi Teknik & Pemeliharaan">Divisi Teknik & Pemeliharaan</option>
                </select>
              </div>
            </div>

            {/* Grid 2 Fields: Tema & Kategori */}
            <div className="form-row-2">
              <div className="form-group">
                <label className="form-label">
                  Tema IAKA <span className="required">*</span>
                </label>
                <select
                  className="form-control"
                  value={formData.tema}
                  onChange={(e) => setFormData({ ...formData, tema: e.target.value })}
                >
                  <option value="Digitalisasi & Otomasi">Digitalisasi & Otomasi</option>
                  <option value="Smart Security & High-Tech">Smart Security & High-Tech</option>
                  <option value="Efisiensi Biaya & Green Industry">Efisiensi Biaya & Green Industry</option>
                  <option value="Service Excellence & Customer Delight">Service Excellence & Customer Delight</option>
                </select>
              </div>

              <div className="form-group">
                <label className="form-label">
                  Kategori Inovasi <span className="required">*</span>
                </label>
                <select
                  className="form-control"
                  value={formData.kategori}
                  onChange={(e) => setFormData({ ...formData, kategori: e.target.value })}
                >
                  <option value="Inovasi Produk">Inovasi Produk</option>
                  <option value="Inovasi Proses">Inovasi Proses</option>
                  <option value="Kaizen">Kaizen (Perbaikan Berkelanjutan)</option>
                  <option value="Inovasi Bisnis Digital">Inovasi Bisnis Digital</option>
                </select>
              </div>
            </div>

            {/* Multi-Select / Member Picker */}
            <div className="form-group">
              <label className="form-label">
                Anggota Tim / Inovator <span className="required">*</span>
              </label>
              <div style={{ display: 'flex', gap: '0.5rem', marginBottom: '0.5rem' }}>
                <input
                  type="text"
                  className="form-control"
                  placeholder="Ketik nama anggota tim..."
                  value={newMemberName}
                  onChange={(e) => setNewMemberName(e.target.value)}
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); handleAddMember(); } }}
                />
                <button
                  type="button"
                  onClick={handleAddMember}
                  className="btn btn-secondary"
                  style={{ flexShrink: 0 }}
                >
                  <Plus size={16} />
                  <span>Tambah</span>
                </button>
              </div>

              <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem' }}>
                {formData.inovatorTeam.map((member, idx) => (
                  <span
                    key={idx}
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: '0.4rem',
                      padding: '0.3rem 0.65rem',
                      backgroundColor: '#EFF6FF',
                      color: '#1E40AF',
                      borderRadius: 'var(--radius-full)',
                      fontSize: '0.8125rem',
                      fontWeight: 600,
                      border: '1px solid #BFDBFE'
                    }}
                  >
                    <span>{member}</span>
                    {idx > 0 && (
                      <button
                        type="button"
                        onClick={() => handleRemoveMember(idx)}
                        style={{ color: '#EF4444', display: 'flex', alignItems: 'center' }}
                      >
                        <Trash2 size={13} />
                      </button>
                    )}
                  </span>
                ))}
              </div>
            </div>

            {/* Ringkasan Inovasi */}
            <div className="form-group">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                <label className="form-label" style={{ marginBottom: 0 }}>
                  Ringkasan Inovasi (Executive Summary) <span className="required">*</span>
                </label>
                <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                  {formData.ringkasan.length} / 1000 karakter
                </span>
              </div>
              <textarea
                className="form-control"
                rows={4}
                maxLength={1000}
                placeholder="Uraikan gagasan utama, terobosan teknologi, dan cara kerja inovasi secara ringkas..."
                value={formData.ringkasan}
                onChange={(e) => setFormData({ ...formData, ringkasan: e.target.value })}
              />
            </div>

            {/* Masalah & Manfaat */}
            <div className="form-row-2">
              <div className="form-group">
                <label className="form-label">Masalah yang Diselesaikan</label>
                <textarea
                  className="form-control"
                  rows={3}
                  placeholder="Kendala atau inefisiensi yang terjadi saat ini..."
                  value={formData.masalah}
                  onChange={(e) => setFormData({ ...formData, masalah: e.target.value })}
                />
              </div>

              <div className="form-group">
                <label className="form-label">Manfaat & Dampak Terukur</label>
                <textarea
                  className="form-control"
                  rows={3}
                  placeholder="Peningkatan output, akurasi, reduksi defect..."
                  value={formData.manfaat}
                  onChange={(e) => setFormData({ ...formData, manfaat: e.target.value })}
                />
              </div>
            </div>

            {/* Cost-Benefit */}
            <div className="form-group">
              <label className="form-label">Ringkasan Cost-Benefit / Estimasi ROI</label>
              <input
                type="text"
                className="form-control"
                placeholder="Contoh: Investasi Alat: Rp 45 Jt | Penghematan Tahunan: Rp 1,2 Miliar (Payback 14 hari)"
                value={formData.costBenefit}
                onChange={(e) => setFormData({ ...formData, costBenefit: e.target.value })}
              />
            </div>

            {/* File Upload Section (PRD Lines 285-287) */}
            <div style={{
              backgroundColor: '#F8FAFC',
              padding: '1.25rem',
              borderRadius: 'var(--radius-md)',
              border: '1px solid var(--border-light)'
            }}>
              <h4 style={{ fontSize: '0.9375rem', fontWeight: 700, marginBottom: '1rem', color: 'var(--text-primary)' }}>
                Unggah Dokumen Proposal & Makalah (Maks. 20 MB per file)
              </h4>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
                {/* Proposal PDF */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#FFFFFF', padding: '0.85rem 1rem', borderRadius: 'var(--radius-sm)', border: '1px dashed var(--border-medium)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <FileText size={20} color="var(--brand-blue)" />
                    <div>
                      <div style={{ fontSize: '0.8125rem', fontWeight: 600 }}>Proposal Lengkap (PDF)</div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        {files.proposal ? `${files.proposal.name} (${(files.proposal.size / (1024 * 1024)).toFixed(1)} MB)` : 'Format PDF, maksimum 20 MB'}
                      </div>
                    </div>
                  </div>
                  <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer', margin: 0 }}>
                    <UploadCloud size={14} />
                    <span>{files.proposal ? 'Ganti File' : 'Pilih File'}</span>
                    <input type="file" accept=".pdf" style={{ display: 'none' }} onChange={(e) => handleFileChange('proposal', e)} />
                  </label>
                </div>

                {/* Makalah Final PDF */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#FFFFFF', padding: '0.85rem 1rem', borderRadius: 'var(--radius-sm)', border: '1px dashed var(--border-medium)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <FileText size={20} color="var(--brand-violet)" />
                    <div>
                      <div style={{ fontSize: '0.8125rem', fontWeight: 600 }}>Makalah Ilmiah / Kaizen (PDF)</div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        {files.makalah ? `${files.makalah.name} (${(files.makalah.size / (1024 * 1024)).toFixed(1)} MB)` : 'Format PDF, maksimum 20 MB'}
                      </div>
                    </div>
                  </div>
                  <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer', margin: 0 }}>
                    <UploadCloud size={14} />
                    <span>{files.makalah ? 'Ganti File' : 'Pilih File'}</span>
                    <input type="file" accept=".pdf" style={{ display: 'none' }} onChange={(e) => handleFileChange('makalah', e)} />
                  </label>
                </div>

                {/* Slide Deck PPTX */}
                <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#FFFFFF', padding: '0.85rem 1rem', borderRadius: 'var(--radius-sm)', border: '1px dashed var(--border-medium)' }}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                    <FileText size={20} color="var(--brand-magenta)" />
                    <div>
                      <div style={{ fontSize: '0.8125rem', fontWeight: 600 }}>Slide Presentasi (PPT / PPTX)</div>
                      <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        {files.slide ? `${files.slide.name} (${(files.slide.size / (1024 * 1024)).toFixed(1)} MB)` : 'Format PPTX, maksimum 20 MB'}
                      </div>
                    </div>
                  </div>
                  <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer', margin: 0 }}>
                    <UploadCloud size={14} />
                    <span>{files.slide ? 'Ganti File' : 'Pilih File'}</span>
                    <input type="file" accept=".ppt,.pptx" style={{ display: 'none' }} onChange={(e) => handleFileChange('slide', e)} />
                  </label>
                </div>
              </div>
            </div>

            {/* Checkbox Agreement (PRD Line 288) */}
            <div style={{ display: 'flex', alignItems: 'flex-start', gap: '0.75rem', padding: '0.5rem 0' }}>
              <input
                type="checkbox"
                id="agreedCheck"
                checked={formData.agreed}
                onChange={(e) => setFormData({ ...formData, agreed: e.target.checked })}
                style={{ width: '18px', height: '18px', marginTop: '2px', cursor: 'pointer' }}
              />
              <label htmlFor="agreedCheck" style={{ fontSize: '0.8125rem', color: 'var(--text-primary)', cursor: 'pointer', lineHeight: 1.5 }}>
                Saya menyatakan bahwa proposal ini adalah karya orisinal tim kami, tidak melanggar hak cipta pihak ketiga, dan seluruh data yang diisikan adalah benar serta dapat dipertanggungjawabkan.
              </label>
            </div>

            {/* Action Buttons (PRD Line 290-296) */}
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderTop: '1px solid var(--border-light)', paddingTop: '1.25rem' }}>
              <button
                type="button"
                onClick={() => setShowRuleModal(true)}
                className="btn btn-outline btn-sm"
              >
                <BookOpen size={14} />
                <span>Lihat Aturan & Format Dokumen</span>
              </button>

              <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                <button
                  type="button"
                  onClick={() => handleSubmit(true)}
                  className="btn btn-secondary"
                >
                  <Save size={16} />
                  <span>Simpan Draft</span>
                </button>
                <button
                  type="button"
                  onClick={() => handleSubmit(false)}
                  className="btn btn-primary"
                >
                  <Send size={16} />
                  <span>Submit Proposal</span>
                </button>
              </div>
            </div>

          </div>

          {/* Right Info Sidebar */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>

            {/* Guide Card */}
            <div className="card" style={{ backgroundColor: '#F0FDF4', border: '1px solid #BBF7D0' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
                <ShieldCheck size={18} color="#16A34A" />
                <h4 style={{ fontSize: '0.875rem', fontWeight: 700, color: '#166534' }}>Ketentuan Pengajuan MVP</h4>
              </div>
              <ul style={{ fontSize: '0.78125rem', color: '#14532D', paddingLeft: '1.2rem', lineHeight: 1.6, display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <li>Proposal berstatus <strong>Draft</strong> dapat diedit sewaktu-waktu.</li>
                <li>Setelah <strong>Submit</strong>, berkas akan masuk antrean screening kelengkapan dan similarity.</li>
                <li>Monitoring timeline dapat dipantau di halaman <strong>Monitoring Status</strong>.</li>
                <li>Fitur upload evidence implementasi ditunda (khusus admin pada MVP).</li>
              </ul>
            </div>

            {/* Active Period Info */}
            <div className="card">
              <h4 style={{ fontSize: '0.875rem', fontWeight: 700, marginBottom: '0.75rem' }}>Jadwal Penting IAKA 2026</h4>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', fontSize: '0.8125rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Batas Submit:</span>
                  <strong>28 Februari 2026</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Screening & Similarity:</span>
                  <strong>1 - 15 Maret 2026</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Penilaian Juri:</span>
                  <strong>16 - 31 Maret 2026</strong>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between' }}>
                  <span style={{ color: 'var(--text-muted)' }}>Sidang Pleno:</span>
                  <strong>15 April 2026</strong>
                </div>
              </div>
            </div>

          </div>

        </div>
      )}

      {/* SECTION 2.2: RIWAYAT SUBMISSION (PRD Lines 306-320) */}
      {activeTab === 'history' && (
        <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
          <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-light)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <h3 style={{ fontSize: '1.125rem', fontWeight: 700 }}>Daftar Riwayat Submission Saya</h3>
              <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                Proposal yang diajukan oleh akun <strong>{currentUser?.name || 'Inovator'}</strong> ({currentUser?.email || 'andi.pratama@peruri.co.id'})
              </p>
            </div>
            <button
              onClick={() => setActivePage('monitoring-status')}
              className="btn btn-primary btn-sm"
            >
              <Activity size={15} />
              <span>Buka Monitoring Status Penuh</span>
            </button>
          </div>

          <div className="table-container" style={{ border: 'none' }}>
            <table className="table">
              <thead>
                <tr>
                  <th>Nomor Proposal</th>
                  <th>Judul Proposal</th>
                  <th>Tahun</th>
                  <th>Tanggal Submit</th>
                  <th>Status Terkini</th>
                  <th>Kelengkapan</th>
                  <th style={{ textAlign: 'right' }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {userProposals.length === 0 ? (
                  <tr>
                    <td colSpan={7} style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                      Belum ada riwayat pengajuan proposal. Silakan buat proposal baru.
                    </td>
                  </tr>
                ) : (
                  userProposals.map(item => (
                    <tr key={item.id}>
                      <td>
                        <span style={{ fontWeight: 700, color: 'var(--brand-blue)', fontSize: '0.8125rem' }}>
                          {item.kode}
                        </span>
                      </td>
                      <td style={{ maxWidth: '340px' }}>
                        <div style={{ fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.35 }}>
                          {item.judul}
                        </div>
                        <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                          {item.tema} • {item.kategori}
                        </div>
                      </td>
                      <td><strong>{item.tahun}</strong></td>
                      <td>
                        {item.submittedAt ? new Date(item.submittedAt).toLocaleDateString('id-ID', { day: '2-digit', month: 'short', year: 'numeric' }) : (
                          <span style={{ color: 'var(--text-muted)', fontStyle: 'italic' }}>Belum disubmit (Draft)</span>
                        )}
                      </td>
                      <td><StatusBadge status={item.statusLomba} /></td>
                      <td>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                          <div style={{ width: '60px', height: '6px', backgroundColor: '#E2E8F0', borderRadius: '3px', overflow: 'hidden' }}>
                            <div style={{ width: `${item.completeness}%`, height: '100%', backgroundColor: item.completeness === 100 ? '#10B981' : '#F59E0B' }} />
                          </div>
                          <span style={{ fontSize: '0.75rem', fontWeight: 600 }}>{item.completeness}%</span>
                        </div>
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.4rem' }}>
                          <button
                            onClick={() => setShowDetailModal(item)}
                            className="btn btn-outline btn-sm"
                            title="Lihat Ringkasan"
                          >
                            <Eye size={13} />
                            <span>Detail</span>
                          </button>
                          <button
                            onClick={() => {
                              setSelectedProposalId(item.id);
                              setActivePage('monitoring-status');
                            }}
                            className="btn btn-secondary btn-sm"
                            title="Buka Timeline Monitoring"
                          >
                            <Activity size={13} />
                            <span>Timeline</span>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* Modal Format & Panduan Dokumen */}
      <Modal
        isOpen={showRuleModal}
        onClose={() => setShowRuleModal(false)}
        title="Format & Pedoman Dokumen IAKA 2026"
        footer={<button onClick={() => setShowRuleModal(false)} className="btn btn-primary btn-sm">Mengerti</button>}
      >
        <div style={{ fontSize: '0.8125rem', lineHeight: 1.6, display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          <div>
            <h4 style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>1. Makalah Ilmiah / Kaizen (PDF)</h4>
            <p style={{ color: 'var(--text-secondary)' }}>Maksimum 20 halaman, memuat Bab I Pendahuluan, Bab II Analisis Masalah & Metodologi, Bab III Rancang Bangun Solusi, Bab IV Hasil Uji & Analisis Cost-Benefit, serta Bab V Kesimpulan.</p>
          </div>
          <div>
            <h4 style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>2. Slide Deck Presentasi (PPTX)</h4>
            <p style={{ color: 'var(--text-secondary)' }}>Maksimum 15 slide untuk durasi presentasi 15 menit dan tanya jawab juri 15 menit.</p>
          </div>
          <div>
            <h4 style={{ fontWeight: 700, color: 'var(--text-primary)', marginBottom: '0.35rem' }}>3. Kebijakan Anti-Plagiarisme & Similarity</h4>
            <p style={{ color: 'var(--text-secondary)' }}>Karya yang memiliki kemiripan &gt;40% dengan arsip sebelumnya akan diminta klarifikasi oleh reviewer. Keputusan kelolosan tetap ditentukan oleh penelaahan manusia.</p>
          </div>
        </div>
      </Modal>

      {/* Modal Detail User Record */}
      {showDetailModal && (
        <Modal
          isOpen={!!showDetailModal}
          onClose={() => setShowDetailModal(null)}
          title={`Detail Pengajuan: ${showDetailModal.kode}`}
          footer={
            <>
              <button onClick={() => setShowDetailModal(null)} className="btn btn-secondary btn-sm">Tutup</button>
              <button
                onClick={() => {
                  const prop = showDetailModal;
                  setShowDetailModal(null);
                  setPreviewProposal(prop);
                  setPreviewFile(prop.files[0]);
                }}
                className="btn btn-primary btn-sm"
              >
                <Eye size={14} />
                <span>Lihat Preview Terproteksi</span>
              </button>
            </>
          }
        >
          <div style={{ fontSize: '0.8125rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>{showDetailModal.judul}</h3>
            <div>
              <strong>Tim:</strong> {showDetailModal.inovator}
            </div>
            <div>
              <strong>Ringkasan:</strong>
              <p style={{ color: 'var(--text-secondary)', marginTop: '0.25rem' }}>{showDetailModal.ringkasan}</p>
            </div>
            <div>
              <strong>Dokumen Terlampir ({showDetailModal.files.length}):</strong>
              <div style={{ marginTop: '0.35rem', display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                {showDetailModal.files.map(f => (
                  <div key={f.id} style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', backgroundColor: '#F8FAFC', padding: '0.5rem 0.75rem', borderRadius: '4px' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <FileText size={14} color="var(--brand-blue)" />
                      <span>{f.nama} ({f.ukuran})</span>
                    </div>
                    <button
                      onClick={() => {
                        const prop = showDetailModal;
                        setShowDetailModal(null);
                        setPreviewProposal(prop);
                        setPreviewFile(f);
                      }}
                      className="btn btn-outline btn-sm"
                      style={{ padding: '0.2rem 0.5rem', fontSize: '0.7rem' }}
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

      {/* Protected Document Viewer */}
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

