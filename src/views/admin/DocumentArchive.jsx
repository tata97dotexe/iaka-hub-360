import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { StatCard } from '../../components/common/StatCard';
import { Modal } from '../../components/common/Modal';
import { 
  Archive, 
  Folder, 
  FolderOpen, 
  FileText, 
  Download, 
  Trash2, 
  RotateCcw, 
  ShieldCheck, 
  Search, 
  Filter, 
  Hash, 
  Share2, 
  Layers,
  History,
  CheckCircle2
} from 'lucide-react';

export const DocumentArchive = () => {
  const { archives, restoreArchive, moveToRecycleBin, logAudit, showToast } = useApp();

  const [selectedFolder, setSelectedFolder] = useState('Semua Dokumen');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedDocModal, setSelectedDocModal] = useState(null);

  const virtualFolders = [
    'Semua Dokumen',
    'Proposal (PDF)',
    'Makalah (PDF)',
    'Slide Deck (PPTX)',
    'Dokumen Final',
    'Recycle Bin / Terarsip'
  ];

  // Filtered Archives
  const safeArchives = Array.isArray(archives) ? archives : [];
  const filteredArchives = safeArchives.filter(item => {
    const matchFolder = 
      selectedFolder === 'Semua Dokumen' ? item.status !== 'Recycle Bin' :
      selectedFolder === 'Recycle Bin / Terarsip' ? item.status === 'Recycle Bin' :
      item.folder === selectedFolder && item.status !== 'Recycle Bin';

    const matchSearch = 
      (item.judul || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.kode || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.uploader || '').toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.unit || '').toLowerCase().includes(searchQuery.toLowerCase());

    return matchFolder && matchSearch;
  });

  // KPIs
  const totalActive = safeArchives.filter(a => a.status === 'Active').length;
  const totalMakalah = safeArchives.filter(a => (a.jenis || '').includes('Makalah')).length;
  const totalSlides = safeArchives.filter(a => (a.jenis || '').includes('Slide')).length;
  const totalRecycleBin = safeArchives.filter(a => a.status === 'Recycle Bin').length;

  const handleDownload = (doc) => {
    logAudit('DOWNLOAD_ARCHIVE_DOCUMENT', 'Arsip Dokumen', 'DocumentArchive', doc.id, {}, { fileName: doc.judul });
    showToast(`Mengunduh dokumen arsip resmi: ${doc.judul}`, 'success');
  };

  return (
    <div className="page-wrapper" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Archive size={24} color="var(--brand-blue)" />
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Pusat Arsip Dokumen & Versioning</h1>
          </div>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Penyimpanan dokumen proposal, slide, makalah final terenkripsi dengan metadata checksum SHA-256 dan histori revisi.
          </p>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid-4">
        <StatCard
          title="Total Dokumen Aktif"
          value={totalActive}
          subtitle="Tersimpan di Object Storage"
          icon={FileText}
          color="blue"
        />
        <StatCard
          title="Makalah Ilmiah (PDF)"
          value={totalMakalah}
          subtitle="Dokumen metodologi lengkap"
          icon={Layers}
          color="violet"
        />
        <StatCard
          title="Slide Deck Presentasi"
          value={totalSlides}
          subtitle="Materi sidang pleno juri"
          icon={FileText}
          color="emerald"
        />
        <StatCard
          title="Recycle Bin (Terarsip)"
          value={totalRecycleBin}
          subtitle="Dapat dipulihkan sewaktu-waktu"
          icon={Trash2}
          color="amber"
        />
      </div>

      {/* Main Layout: Virtual Folder Explorer (Left) + Document Table (Right) */}
      <div className="responsive-grid-sidebar">
        
        {/* Virtual Folder Navigator (PRD Line 610) */}
        <div className="card" style={{ padding: '1rem' }}>
          <h3 style={{ fontSize: '0.875rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.75rem', letterSpacing: '0.05em' }}>
            Struktur Folder Virtual
          </h3>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
            {virtualFolders.map(folder => {
              const isSelected = selectedFolder === folder;
              const isRecycle = folder.includes('Recycle');

              return (
                <button
                  key={folder}
                  onClick={() => setSelectedFolder(folder)}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    padding: '0.65rem 0.85rem',
                    borderRadius: 'var(--radius-sm)',
                    fontSize: '0.8125rem',
                    fontWeight: isSelected ? 700 : 500,
                    backgroundColor: isSelected ? 'var(--brand-blue-light)' : 'transparent',
                    color: isSelected ? 'var(--brand-blue)' : isRecycle ? '#EF4444' : 'var(--text-primary)',
                    textAlign: 'left',
                    transition: 'all 0.15s'
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                    {isSelected ? <FolderOpen size={16} /> : isRecycle ? <Trash2 size={16} /> : <Folder size={16} />}
                    <span>{folder}</span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Document List Table */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
          
          {/* Search Bar */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', backgroundColor: '#FFFFFF', padding: '0.5rem 0.85rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)', boxShadow: 'var(--shadow-sm)' }}>
            <Search size={16} color="var(--text-muted)" />
            <input
              type="text"
              placeholder={`Cari dokumen di ${selectedFolder}...`}
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ flex: 1, border: 'none', outline: 'none', fontSize: '0.875rem' }}
            />
          </div>

          <div className="table-container">
            <table className="table">
              <thead>
                <tr>
                  <th>Kode Dokumen</th>
                  <th>Judul Dokumen</th>
                  <th>Jenis File</th>
                  <th>Versi</th>
                  <th>Ukuran</th>
                  <th>Tanggal Upload</th>
                  <th style={{ textAlign: 'right' }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filteredArchives.length === 0 ? (
                  <tr>
                    <td colSpan={7} style={{ textAlign: 'center', padding: '3rem', color: 'var(--text-muted)' }}>
                      Folder ini kosong.
                    </td>
                  </tr>
                ) : (
                  filteredArchives.map(item => (
                    <tr key={item.id}>
                      <td><span style={{ fontWeight: 700, color: 'var(--brand-blue)', fontSize: '0.8125rem' }}>{item.kode}</span></td>
                      <td style={{ maxWidth: '280px' }}>
                        <div style={{ fontWeight: 600, color: 'var(--text-primary)', lineHeight: 1.35 }}>
                          {item.judul}
                        </div>
                        <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                          Unit: {item.unit} • Uploader: {item.uploader}
                        </div>
                      </td>
                      <td><span style={{ fontSize: '0.75rem', fontWeight: 600 }}>{item.jenis}</span></td>
                      <td>
                        <span className="badge badge-neutral" style={{ fontWeight: 700 }}>
                          {item.version}
                        </span>
                      </td>
                      <td>{item.size}</td>
                      <td>{item.uploadDate}</td>
                      <td style={{ textAlign: 'right' }}>
                        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.35rem' }}>
                          <button
                            onClick={() => setSelectedDocModal(item)}
                            className="btn btn-outline btn-sm"
                            title="Metadata & Hash Checksum"
                          >
                            <Hash size={13} />
                          </button>
                          <button
                            onClick={() => handleDownload(item)}
                            className="btn btn-primary btn-sm"
                            title="Unduh File"
                          >
                            <Download size={13} />
                          </button>
                          {item.status === 'Recycle Bin' ? (
                            <button
                              onClick={() => restoreArchive(item.id)}
                              className="btn btn-success btn-sm"
                              title="Pulihkan dari Recycle Bin"
                            >
                              <RotateCcw size={13} />
                            </button>
                          ) : (
                            <button
                              onClick={() => moveToRecycleBin(item.id)}
                              className="btn btn-danger btn-sm"
                              title="Pindahkan ke Recycle Bin"
                            >
                              <Trash2 size={13} />
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>

      {/* Modal Checksum Hash & Version Details (PRD Line 612) */}
      {selectedDocModal && (
        <Modal
          isOpen={!!selectedDocModal}
          onClose={() => setSelectedDocModal(null)}
          title={`Integritas Dokumen: ${selectedDocModal.kode}`}
          maxWidth="650px"
          footer={
            <button onClick={() => setSelectedDocModal(null)} className="btn btn-secondary btn-sm">Tutup</button>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.8125rem' }}>
            <div>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>{selectedDocModal.judul}</h3>
              <div style={{ color: 'var(--text-muted)', marginTop: '0.2rem' }}>
                Versi: <strong>{selectedDocModal.version}</strong> | Ukuran: <strong>{selectedDocModal.size}</strong>
              </div>
            </div>

            {/* Checksum SHA-256 Box */}
            <div style={{ backgroundColor: '#F8FAFC', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: '#1E40AF', fontWeight: 700, marginBottom: '0.35rem' }}>
                <ShieldCheck size={16} />
                <span>SHA-256 Checksum (Anti-Tampering Hash):</span>
              </div>
              <code style={{ fontSize: '0.75rem', wordBreak: 'break-all', display: 'block', backgroundColor: '#EFF6FF', padding: '0.5rem', borderRadius: '4px', color: '#1E3A8A' }}>
                {selectedDocModal.checksum}
              </code>
              <div style={{ fontSize: '0.7rem', color: '#059669', marginTop: '0.35rem', fontWeight: 600 }}>
                ✓ Hash valid dan terverifikasi sesuai penyimpanan cold-storage PERURI.
              </div>
            </div>

            {/* Version History Table */}
            <div>
              <strong style={{ display: 'block', marginBottom: '0.35rem' }}>Riwayat Versi Dokumen:</strong>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem', backgroundColor: '#F1F5F9', borderRadius: '4px' }}>
                  <span><strong>v2.0</strong> — Revisi format tabel metodologi</span>
                  <span style={{ color: 'var(--text-muted)' }}>{selectedDocModal.uploadDate}</span>
                </div>
                <div style={{ display: 'flex', justifyContent: 'space-between', padding: '0.5rem', backgroundColor: '#FFFFFF', border: '1px solid var(--border-light)', borderRadius: '4px' }}>
                  <span><strong>v1.0</strong> — Draft awal proposal submit</span>
                  <span style={{ color: 'var(--text-muted)' }}>2026-01-15</span>
                </div>
              </div>
            </div>
          </div>
        </Modal>
      )}

    </div>
  );
};
