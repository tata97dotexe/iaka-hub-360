import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { StatCard } from '../../components/common/StatCard';
import { StatusBadge } from '../../components/common/StatusBadge';
import { Modal } from '../../components/common/Modal';
import {
  FolderTree,
  RefreshCw,
  Database,
  Plus,
  Edit3,
  Trash2,
  Download,
  Upload,
  ShieldCheck,
  AlertTriangle,
  CheckCircle2,
  Clock,
  FileSpreadsheet,
  HardDrive,
  Layers,
  Settings,
  ShieldAlert,
  Search
} from 'lucide-react';

export const MasterDataSyncBackup = () => {
  const {
    currentRole,
    masterData,
    addMasterItem,
    updateMasterItem,
    deleteMasterItem,
    logAudit,
    showToast
  } = useApp();

  const isAdminIT = currentRole === 'admin_it' || currentRole === 'superadmin';

  const [activeTab, setActiveTab] = useState('master'); // 'master' | 'sync' | 'backup'
  const [selectedGroup, setSelectedGroup] = useState('tema');

  // Master Data Add/Edit Modal
  const [modalItem, setModalItem] = useState(null); // { mode: 'add' | 'edit', data: {} }

  // Sync Hub State
  const [syncSource, setSyncSource] = useState('HR_DIRECTORY');
  const [isSyncing, setIsSyncing] = useState(false);
  const [syncDryRunModal, setSyncDryRunModal] = useState(false);
  const [syncLogs, setSyncLogs] = useState([
    { id: 'SYNC-091', timestamp: '2026-02-12 04:00:00', source: 'HR Directory PERURI (SAP)', status: 'Success', added: 12, updated: 3, conflicts: 0 },
    { id: 'SYNC-090', timestamp: '2026-02-11 04:00:00', source: 'HR Directory PERURI (SAP)', status: 'Success', added: 0, updated: 1, conflicts: 0 },
    { id: 'SYNC-089', timestamp: '2026-02-10 14:30:15', source: 'Database Legacy IAKA 2024', status: 'Success', added: 45, updated: 0, conflicts: 2 }
  ]);

  // Backup & Restore State
  const [backupList, setBackupList] = useState([
    { id: 'BAK-2026-02-12', type: 'Full Snapshot', timestamp: '2026-02-12 02:00:00', size: '84.2 MB', checksum: 'sha256:4b227777d4dd1fc61c6f884f48641d02b4d121d3fd328cb08b5531fcacdabf8a', status: 'Healthy', encryption: 'AES-256' },
    { id: 'BAK-2026-02-11', type: 'Incremental', timestamp: '2026-02-11 02:00:00', size: '12.6 MB', checksum: 'sha256:e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855', status: 'Healthy', encryption: 'AES-256' },
    { id: 'BAK-2026-02-10', type: 'Full Snapshot', timestamp: '2026-02-10 02:00:00', size: '83.9 MB', checksum: 'sha256:8f434346648f6b96df89dda901c5176b10a6d83961dd3c1ac88b59b2dc327aa4', status: 'Healthy', encryption: 'AES-256' }
  ]);

  const [restoreModal, setRestoreModal] = useState(null);
  const [restorePhrase, setRestorePhrase] = useState('');
  const [restoreReason, setRestoreReason] = useState('');

  const masterGroups = [
    { id: 'tema', label: '1. Tema IAKA', count: (masterData?.tema || []).length },
    { id: 'kategori', label: '2. Kategori', count: (masterData?.kategori || []).length },
    { id: 'unitKerja', label: '3. Unit Kerja', count: (masterData?.unitKerja || []).length },
    { id: 'statusLomba', label: '4. Status Lomba', count: (masterData?.statusLomba || []).length },
    { id: 'statusImplementasi', label: '5. Status Implementasi', count: (masterData?.statusImplementasi || []).length },
    { id: 'rolePenilai', label: '6. Role Penilai', count: (masterData?.rolePenilai || []).length },
    { id: 'templateDokumen', label: '7. Template Dokumen', count: (masterData?.templateDokumen || []).length },
    { id: 'periodeLomba', label: '8. Periode Lomba', count: (masterData?.periodeLomba || []).length }
  ];

  // Master Data Actions
  const handleSaveMasterItem = () => {
    if (!modalItem?.data?.label && !modalItem?.data?.name) {
      showToast('Nama/Label wajib diisi.', 'warning');
      return;
    }

    const isActiveVal = modalItem.data.active !== false && modalItem.data.isActive !== false;
    const payload = {
      ...modalItem.data,
      active: isActiveVal,
      isActive: isActiveVal
    };

    if (modalItem.mode === 'add') {
      addMasterItem(selectedGroup, payload);
    } else {
      updateMasterItem(selectedGroup, modalItem.data.id || modalItem.data.code, payload);
      showToast('Data master berhasil diperbarui!', 'success');
    }
    setModalItem(null);
  };

  // Sync Now Trigger (PRD Line 667)
  const handleRunSync = () => {
    setIsSyncing(true);
    setTimeout(() => {
      setIsSyncing(false);
      setSyncDryRunModal(true);
    }, 1200);
  };

  const handleApplySync = () => {
    const newLog = {
      id: `SYNC-${Date.now().toString().slice(-3)}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      source: syncSource === 'HR_DIRECTORY' ? 'HR Directory PERURI (SAP Connector)' : 'Database Legacy IAKA',
      status: 'Success',
      added: 4,
      updated: 2,
      conflicts: 0
    };
    setSyncLogs(prev => [newLog, ...prev]);
    logAudit('SYNC_DATA_APPLIED', 'Master Data & Sync', 'SyncJob', newLog.id, {}, newLog);
    showToast('Sinkronisasi data berhasil diterapkan ke database master!', 'success', 'Sync Selesai');
    setSyncDryRunModal(false);
  };

  // Backup Now Trigger (PRD Line 680)
  const handleCreateBackup = (type = 'Full Snapshot') => {
    const newBackup = {
      id: `BAK-${new Date().toISOString().substring(0, 10)}-${Date.now().toString().slice(-4)}`,
      type,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      size: type === 'Full Snapshot' ? '85.1 MB' : '14.2 MB',
      checksum: 'sha256:7c9e7c1494b2684ab7c19d6e80f376687ce53f5ec3380dac3c4dec2c6a804f7a',
      status: 'Healthy',
      encryption: 'AES-256'
    };
    setBackupList(prev => [newBackup, ...prev]);
    logAudit('CREATE_BACKUP', 'Master Data & Backup', 'BackupJob', newBackup.id, {}, newBackup);
    showToast(`Backup ${type} berhasil dibuat (${newBackup.size})`, 'success', 'Backup Selesai');
  };

  // Controlled Restore Submit (PRD Lines 687-693)
  const handleConfirmRestore = () => {
    if (restorePhrase !== 'KONFIRMASI RESTORE') {
      showToast('Frasa konfirmasi tidak cocok. Harap ketik "KONFIRMASI RESTORE" dengan huruf besar.', 'error', 'Verifikasi Gagal');
      return;
    }
    if (!restoreReason.trim()) {
      showToast('Alasan pemulihan wajib diisi untuk catatan audit trail.', 'warning', 'Alasan Wajib');
      return;
    }

    logAudit('CONTROLLED_RESTORE_EXECUTED', 'Master Data & Backup', 'RestorePoint', restoreModal.id, {}, {
      reason: restoreReason,
      restoredFrom: restoreModal.id,
      timestamp: restoreModal.timestamp
    });

    showToast(`Restore berhasil! Database dipulihkan ke restore point ${restoreModal.id}. Pre-restore backup telah disimpan otomatis.`, 'success', 'Restore Selesai');
    setRestoreModal(null);
    setRestorePhrase('');
    setRestoreReason('');
  };

  return (
    <div className="page-wrapper" style={{ display: 'flex', flexDirection: 'column', gap: '1.75rem' }}>

      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <FolderTree size={24} color="var(--brand-blue)" />
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Master Data, Sync Hub & Backup Recovery</h1>
          </div>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Pengelolaan 8 kelompok data master, integrasi sinkronisasi HR/legacy, dan kontrol disaster recovery RPO &lt;24 jam.
          </p>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginTop: '0.45rem' }}>
            <span style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: '0.35rem',
              padding: '0.2rem 0.65rem',
              borderRadius: 'var(--radius-full)',
              fontSize: '0.71875rem',
              fontWeight: 700,
              backgroundColor: isAdminIT ? '#EFF6FF' : '#F1F5F9',
              color: isAdminIT ? '#1D4ED8' : '#64748B',
              border: isAdminIT ? '1px solid #BFDBFE' : '1px solid #E2E8F0'
            }}>
              <ShieldCheck size={13} color={isAdminIT ? '#1D4ED8' : '#64748B'} />
              <span>Otoritas Kontrol Status & Data Master: {isAdminIT ? 'Akun Admin IT (Super Administrator) — Akses Penuh' : 'Mode Baca (Khusus Akun Admin IT)'}</span>
            </span>
          </div>
        </div>

        {/* Tab Controls */}
        <div style={{
          display: 'flex',
          backgroundColor: '#FFFFFF',
          padding: '0.35rem',
          borderRadius: 'var(--radius-md)',
          border: '1px solid var(--border-light)'
        }}>
          {[
            { id: 'master', label: 'Data Master (8 Kelompok)', icon: FolderTree },
            { id: 'sync', label: 'Sinkronisasi Data (Sync Hub)', icon: RefreshCw },
            { id: 'backup', label: 'Backup & Restore Terkontrol', icon: HardDrive }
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
                  gap: '0.4rem',
                  padding: '0.5rem 1rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.8125rem',
                  fontWeight: 700,
                  backgroundColor: isActive ? 'var(--brand-blue)' : 'transparent',
                  color: isActive ? '#FFFFFF' : 'var(--text-secondary)',
                  transition: 'all 0.15s'
                }}
              >
                <Icon size={15} />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* TAB 1: MASTER DATA MANAGEMENT (8 Kelompok) */}
      {activeTab === 'master' && (
        <div className="responsive-grid-sidebar">

          {/* Master Groups List (PRD Line 641-649) */}
          <div className="card" style={{ padding: '0.85rem' }}>
            <h3 style={{ fontSize: '0.75rem', fontWeight: 800, textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: '0.75rem', letterSpacing: '0.05em' }}>
              8 Kelompok Data Master
            </h3>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '0.3rem' }}>
              {masterGroups.map(grp => {
                const isSelected = selectedGroup === grp.id;
                return (
                  <button
                    key={grp.id}
                    onClick={() => setSelectedGroup(grp.id)}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.65rem 0.85rem',
                      borderRadius: 'var(--radius-sm)',
                      fontSize: '0.8125rem',
                      fontWeight: isSelected ? 700 : 500,
                      backgroundColor: isSelected ? 'var(--brand-blue-light)' : 'transparent',
                      color: isSelected ? 'var(--brand-blue)' : 'var(--text-primary)',
                      textAlign: 'left',
                      transition: 'all 0.15s'
                    }}
                  >
                    <span>{grp.label}</span>
                    <span style={{ fontSize: '0.7rem', padding: '0.1rem 0.4rem', backgroundColor: isSelected ? '#FFFFFF' : '#F1F5F9', borderRadius: 'var(--radius-full)' }}>
                      {grp.count}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Master Items Table & Actions */}
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '0.75rem' }}>
              <div>
                <h3 style={{ fontSize: '1.1rem', fontWeight: 700 }}>
                  Kelola {masterGroups.find(g => g.id === selectedGroup)?.label}
                </h3>
                <p style={{ fontSize: '0.78125rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                  Standarisasi referensi kode, nama, deskripsi, dan status aktif.
                </p>
              </div>

              <div style={{ display: 'flex', gap: '0.5rem' }}>
                <button
                  onClick={() => setModalItem({ mode: 'add', data: { code: '', label: '', description: '', active: true } })}
                  className="btn btn-primary btn-sm"
                >
                  <Plus size={14} />
                  <span>Tambah Data</span>
                </button>
              </div>
            </div>

            <div className="table-container" style={{ border: 'none' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Urutan</th>
                    <th>Kode / ID</th>
                    <th>Nama / Label</th>
                    <th>Deskripsi</th>
                    <th>Status</th>
                    <th style={{ textAlign: 'right' }}>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {(masterData[selectedGroup] || []).map((item, idx) => (
                    <tr key={item.id || idx}>
                      <td><strong>{item.sortOrder || idx + 1}</strong></td>
                      <td><span style={{ fontWeight: 700, color: 'var(--brand-blue)', fontSize: '0.8125rem' }}>{item.code || item.id}</span></td>
                      <td><strong>{item.label || item.nama || item.name}</strong></td>
                      <td style={{ maxWidth: '300px', fontSize: '0.78125rem', color: 'var(--text-secondary)' }}>
                        {item.description || '-'}
                      </td>
                      <td>
                        {(() => {
                          const isItemActive = item.active !== false && item.isActive !== false;
                          if (isAdminIT) {
                            return (
                              <button
                                type="button"
                                onClick={() => {
                                  const newActive = !isItemActive;
                                  updateMasterItem(selectedGroup, item.id || item.code, { active: newActive, isActive: newActive });
                                  showToast(`Status "${item.label || item.nama || item.name}" diubah menjadi ${newActive ? 'Aktif' : 'Nonaktif'}`, 'info', 'Status Diperbarui');
                                }}
                                style={{
                                  cursor: 'pointer',
                                  display: 'inline-flex',
                                  alignItems: 'center',
                                  gap: '0.35rem',
                                  padding: '0.25rem 0.65rem',
                                  borderRadius: 'var(--radius-full)',
                                  fontSize: '0.75rem',
                                  fontWeight: 700,
                                  border: isItemActive ? '1px solid #A7F3D0' : '1px solid #CBD5E1',
                                  backgroundColor: isItemActive ? '#ECFDF5' : '#F1F5F9',
                                  color: isItemActive ? '#065F46' : '#64748B',
                                  transition: 'all 0.15s ease'
                                }}
                                title="Admin IT: Klik untuk mengubah status data master ini (Aktif / Nonaktif)"
                              >
                                <span style={{
                                  width: '7px',
                                  height: '7px',
                                  borderRadius: '50%',
                                  backgroundColor: isItemActive ? '#10B981' : '#94A3B8'
                                }} />
                                <span>{isItemActive ? 'Aktif' : 'Nonaktif'}</span>
                              </button>
                            );
                          }
                          return (
                            <span
                              className={`badge ${isItemActive ? 'badge-success' : 'badge-neutral'}`}
                              style={{ display: 'inline-flex', alignItems: 'center', gap: '0.3rem' }}
                              title="Hanya akun Admin IT yang dapat mengubah status"
                            >
                              <span style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: isItemActive ? '#10B981' : '#94A3B8' }} />
                              <span>{isItemActive ? 'Aktif' : 'Nonaktif'}</span>
                            </span>
                          );
                        })()}
                      </td>
                      <td style={{ textAlign: 'right' }}>
                        {isAdminIT ? (
                          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-end', gap: '0.35rem' }}>
                            <button
                              onClick={() => setModalItem({ mode: 'edit', data: { ...item } })}
                              className="btn btn-secondary btn-sm"
                              title="Edit Data Master"
                            >
                              <Edit3 size={13} />
                            </button>
                            <button
                              onClick={() => deleteMasterItem(selectedGroup, item.id || item.code)}
                              className="btn btn-danger btn-sm"
                              title="Hapus Data Master"
                            >
                              <Trash2 size={13} />
                            </button>
                          </div>
                        ) : (
                          <span style={{ fontSize: '0.75rem', color: '#94A3B8', fontStyle: 'italic' }}>Read Only</span>
                        )}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* TAB 2: SINKRONISASI DATA (Sync Hub) (PRD Lines 664-676) */}
      {activeTab === 'sync' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

          {/* Sync Trigger Card */}
          <div className="card" style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1rem' }}>
              <div>
                <h3 style={{ fontSize: '1.125rem', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <RefreshCw size={20} color="var(--brand-blue)" />
                  <span>Pusat Sinkronisasi Master Data (Sync Hub)</span>
                </h3>
                <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '0.2rem' }}>
                  Sinkronisasikan struktur unit kerja dan direktori karyawan dari SAP/LDAP PERURI secara terkontrol.
                </p>
              </div>

              <button
                onClick={handleRunSync}
                disabled={isSyncing}
                className="btn btn-primary"
              >
                <RefreshCw size={16} className={isSyncing ? 'animate-spin' : ''} />
                <span>{isSyncing ? 'Memindai Sumber Data...' : 'Sync Now (Manual)'}</span>
              </button>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))', gap: '1rem', borderTop: '1px solid var(--border-light)', paddingTop: '1.25rem' }}>
              <div>
                <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem' }}>
                  Pilih Sumber Sinkronisasi:
                </label>
                <select
                  value={syncSource}
                  onChange={(e) => setSyncSource(e.target.value)}
                  className="form-control"
                >
                  <option value="HR_DIRECTORY">Direktori Karyawan & Unit Kerja (SAP PERURI)</option>
                  <option value="LEGACY_DB">Database Legacy Repositori IAKA 2024</option>
                  <option value="DOC_STORE">Object Storage Repository Sync</option>
                </select>
              </div>

              <div>
                <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem' }}>
                  Jadwal Sinkronisasi Otomatis:
                </label>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', height: '40px' }}>
                  <span className="badge badge-success">Setiap Hari 04:00 WIB</span>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Status: Aktif</span>
                </div>
              </div>

              <div>
                <label style={{ fontSize: '0.75rem', fontWeight: 700, color: 'var(--text-secondary)', display: 'block', marginBottom: '0.35rem' }}>
                  Conflict Resolution Strategy:
                </label>
                <select className="form-control">
                  <option value="SOURCE_WIN">Gunakan Data Sumber (Source Authoritative)</option>
                  <option value="LOCAL_WIN">Pertahankan Data Lokal</option>
                  <option value="MANUAL_REVIEW">Manual Review Sebelum Apply</option>
                </select>
              </div>
            </div>
          </div>

          {/* Sync History Logs */}
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-light)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Riwayat Pelaksanaan Sync Job</h3>
              <button
                onClick={() => showToast('Pencarian database master berhasil di-reindex!', 'success')}
                className="btn btn-secondary btn-sm"
              >
                <span>Reindex Search Engine</span>
              </button>
            </div>

            <div className="table-container" style={{ border: 'none' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Job ID</th>
                    <th>Waktu Eksekusi</th>
                    <th>Sumber Data</th>
                    <th>Record Baru</th>
                    <th>Record Berubah</th>
                    <th>Konflik</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {syncLogs.map(log => (
                    <tr key={log.id}>
                      <td><span style={{ fontWeight: 700, color: 'var(--brand-blue)' }}>{log.id}</span></td>
                      <td>{log.timestamp}</td>
                      <td>{log.source}</td>
                      <td><strong style={{ color: '#10B981' }}>+{log.added}</strong></td>
                      <td><strong style={{ color: 'var(--brand-blue)' }}>{log.updated}</strong></td>
                      <td>{log.conflicts > 0 ? <strong style={{ color: '#EF4444' }}>{log.conflicts}</strong> : '0'}</td>
                      <td><span className="badge badge-success">{log.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* TAB 3: BACKUP & RESTORE TERKONTROL (PRD Lines 678-697) */}
      {activeTab === 'backup' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem' }}>

          {/* Backup Summary Banner */}
          <div className="card" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: '1.25rem', backgroundColor: '#FAFCFF', border: '1px solid #BFDBFE' }}>
            <div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <HardDrive size={22} color="var(--brand-blue)" />
                <h3 style={{ fontSize: '1.125rem', fontWeight: 800 }}>Disaster Recovery & Backup Repository</h3>
              </div>
              <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '0.35rem' }}>
                Target Operasional: <strong>RPO maksimal 24 jam</strong> | <strong>RTO maksimal 4 jam</strong>. Enkripsi AES-256 aktif.
              </p>
            </div>

            <div style={{ display: 'flex', gap: '0.6rem' }}>
              <button
                onClick={() => handleCreateBackup('Incremental')}
                className="btn btn-secondary btn-sm"
              >
                <span>Backup Incremental</span>
              </button>
              <button
                onClick={() => handleCreateBackup('Full Snapshot')}
                className="btn btn-primary btn-sm"
              >
                <HardDrive size={15} />
                <span>Backup Now (Full Snapshot)</span>
              </button>
            </div>
          </div>

          {/* Restore Point Table */}
          <div className="card" style={{ padding: 0, overflow: 'hidden' }}>
            <div style={{ padding: '1.25rem 1.5rem', borderBottom: '1px solid var(--border-light)' }}>
              <h3 style={{ fontSize: '1.05rem', fontWeight: 700 }}>Daftar Restore Point Tersedia</h3>
              <p style={{ fontSize: '0.78125rem', color: 'var(--text-secondary)', marginTop: '0.15rem' }}>
                Restore memerlukan otorisasi admin khusus, pembuatan pre-restore snapshot otomatis, dan alasan wajib.
              </p>
            </div>

            <div className="table-container" style={{ border: 'none' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Snapshot ID</th>
                    <th>Tipe Backup</th>
                    <th>Waktu Snapshot</th>
                    <th>Ukuran File</th>
                    <th>Checksum SHA-256</th>
                    <th>Enkripsi</th>
                    <th>Integritas</th>
                    <th style={{ textAlign: 'right' }}>Aksi Restore</th>
                  </tr>
                </thead>
                <tbody>
                  {backupList.map(bak => (
                    <tr key={bak.id}>
                      <td><span style={{ fontWeight: 700, color: 'var(--brand-blue)' }}>{bak.id}</span></td>
                      <td><strong>{bak.type}</strong></td>
                      <td>{bak.timestamp}</td>
                      <td>{bak.size}</td>
                      <td style={{ fontSize: '0.7rem', color: 'var(--text-muted)' }}>
                        {bak.checksum.substring(0, 18)}...
                      </td>
                      <td><span className="badge badge-purple">{bak.encryption}</span></td>
                      <td><span className="badge badge-success">{bak.status}</span></td>
                      <td style={{ textAlign: 'right' }}>
                        <button
                          onClick={() => {
                            setRestoreModal(bak);
                            setRestorePhrase('');
                            setRestoreReason('');
                          }}
                          className="btn btn-danger btn-sm"
                          style={{ fontSize: '0.75rem', padding: '0.3rem 0.65rem' }}
                        >
                          <span>Restore...</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      )}

      {/* Modal Add/Edit Master Item */}
      {modalItem && (
        <Modal
          isOpen={!!modalItem}
          onClose={() => setModalItem(null)}
          title={`${modalItem.mode === 'add' ? 'Tambah Data Master' : 'Edit Data Master'}: ${masterGroups.find(g => g.id === selectedGroup)?.label}`}
          maxWidth="550px"
          footer={
            <>
              <button onClick={() => setModalItem(null)} className="btn btn-secondary btn-sm">Batal</button>
              <button onClick={handleSaveMasterItem} className="btn btn-primary btn-sm">Simpan Data</button>
            </>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.8125rem' }}>
            <div className="form-group">
              <label className="form-label">Kode Unik <span className="required">*</span></label>
              <input
                type="text"
                className="form-control"
                placeholder="Contoh: TEMA-AI, DIV-PRODUKSI"
                value={modalItem.data.code || ''}
                onChange={(e) => setModalItem({ ...modalItem, data: { ...modalItem.data, code: e.target.value } })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Nama / Label <span className="required">*</span></label>
              <input
                type="text"
                className="form-control"
                placeholder="Contoh: Digitalisasi & Otomasi"
                value={modalItem.data.label || modalItem.data.name || ''}
                onChange={(e) => setModalItem({ ...modalItem, data: { ...modalItem.data, label: e.target.value } })}
              />
            </div>

            <div className="form-group">
              <label className="form-label">Deskripsi Lengkap</label>
              <textarea
                className="form-control"
                rows={3}
                placeholder="Uraian fungsi atau cakupan..."
                value={modalItem.data.description || ''}
                onChange={(e) => setModalItem({ ...modalItem, data: { ...modalItem.data, description: e.target.value } })}
              />
            </div>

            <div className="form-group" style={{ marginBottom: 0 }}>
              <label className="form-label" style={{ fontWeight: 700 }}>Status Keaktifan Data Master</label>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', marginTop: '0.35rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer', fontSize: '0.8125rem' }}>
                  <input
                    type="radio"
                    name="masterStatusRadio"
                    checked={modalItem.data.active !== false && modalItem.data.isActive !== false}
                    onChange={() => setModalItem({ ...modalItem, data: { ...modalItem.data, active: true, isActive: true } })}
                  />
                  <span style={{ color: '#047857', fontWeight: 700 }}>● Aktif (Tersedia Digunakan di Form & Filter)</span>
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', cursor: 'pointer', fontSize: '0.8125rem' }}>
                  <input
                    type="radio"
                    name="masterStatusRadio"
                    checked={modalItem.data.active === false || modalItem.data.isActive === false}
                    onChange={() => setModalItem({ ...modalItem, data: { ...modalItem.data, active: false, isActive: false } })}
                  />
                  <span style={{ color: '#64748B', fontWeight: 700 }}>○ Nonaktif (Disembunyikan)</span>
                </label>
              </div>
            </div>
          </div>
        </Modal>
      )}

      {/* Modal Dry Run Sync Preview (PRD Line 670-672) */}
      {syncDryRunModal && (
        <Modal
          isOpen={syncDryRunModal}
          onClose={() => setSyncDryRunModal(false)}
          title="Dry-Run Preview Sinkronisasi Data SAP PERURI"
          maxWidth="600px"
          footer={
            <>
              <button onClick={() => setSyncDryRunModal(false)} className="btn btn-secondary btn-sm">Batalkan</button>
              <button onClick={handleApplySync} className="btn btn-primary btn-sm">Terapkan Perubahan (Apply)</button>
            </>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', fontSize: '0.8125rem' }}>
            <p style={{ color: 'var(--text-secondary)' }}>
              Hasil pemindaian sumber data terhadap database master IAKA:
            </p>

            <div className="form-row-2">
              <div style={{ backgroundColor: '#ECFDF5', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid #A7F3D0' }}>
                <span style={{ color: '#065F46', fontWeight: 700 }}>Record Baru Ditemukan:</span>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#047857' }}>+4 Unit Kerja Baru</div>
              </div>
              <div style={{ backgroundColor: '#EFF6FF', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid #BFDBFE' }}>
                <span style={{ color: '#1E40AF', fontWeight: 700 }}>Record Berubah:</span>
                <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#1D4ED8' }}>2 Unit Dimutasi</div>
              </div>
            </div>

            <div style={{ fontSize: '0.75rem', color: '#10B981', fontWeight: 600 }}>
              ✓ Tidak ada konflik data (Zero Conflicts). Siap diterapkan secara aman.
            </div>
          </div>
        </Modal>
      )}

      {/* Modal Controlled Restore (PRD Lines 688-690) */}
      {restoreModal && (
        <Modal
          isOpen={!!restoreModal}
          onClose={() => setRestoreModal(null)}
          title="⚠️ PERINGATAN: Pemulihan Database Terkontrol (Controlled Restore)"
          maxWidth="640px"
          footer={
            <>
              <button onClick={() => setRestoreModal(null)} className="btn btn-secondary btn-sm">Batal</button>
              <button onClick={handleConfirmRestore} className="btn btn-danger btn-sm">
                <ShieldAlert size={14} />
                <span>Eksekusi Pemulihan Database</span>
              </button>
            </>
          }
        >
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', fontSize: '0.8125rem' }}>
            <div style={{ backgroundColor: '#FEF2F2', padding: '1rem', borderRadius: 'var(--radius-sm)', border: '1px solid #FECACA', color: '#991B1B', lineHeight: 1.5 }}>
              <strong>Perhatian Kritis:</strong> Tindakan ini akan mengembalikan seluruh database ke kondisi restore point <strong>{restoreModal.id} ({restoreModal.timestamp})</strong>. Sistem akan membuat pre-restore snapshot otomatis sebelum restore dieksekusi.
            </div>

            <div className="form-group">
              <label className="form-label">
                Alasan Resmi Pemulihan (Wajib Masuk Audit Trail) <span className="required">*</span>
              </label>
              <textarea
                className="form-control"
                rows={3}
                placeholder="Contoh: Pemulihan pasca-insiden korupsi data master atau uji coba disaster recovery berkala..."
                value={restoreReason}
                onChange={(e) => setRestoreReason(e.target.value)}
              />
            </div>

            <div className="form-group">
              <label className="form-label">
                Ketik Frasa Konfirmasi: <code style={{ color: '#EF4444', fontWeight: 800 }}>KONFIRMASI RESTORE</code> <span className="required">*</span>
              </label>
              <input
                type="text"
                className="form-control"
                placeholder="KONFIRMASI RESTORE"
                value={restorePhrase}
                onChange={(e) => setRestorePhrase(e.target.value)}
                style={{ fontWeight: 700, letterSpacing: '0.05em' }}
              />
            </div>
          </div>
        </Modal>
      )}

    </div>
  );
};
