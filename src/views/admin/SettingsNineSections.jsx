import React, { useState, useEffect } from 'react';
import { useApp } from '../../context/AppContext';
import { Modal } from '../../components/common/Modal';
import { 
  Settings, 
  Sliders, 
  GitPullRequest, 
  Bell, 
  ShieldCheck, 
  FileText, 
  Mail, 
  Palette, 
  Calendar, 
  Stamp, 
  Save, 
  CheckCircle2, 
  AlertCircle, 
  Plus, 
  Trash2, 
  Eye, 
  Lock,
  Download,
  Users,
  RotateCcw
} from 'lucide-react';


export const SettingsNineSections = () => {
  const { 
    settings, 
    setSettings, 
    auditLogs, 
    logAudit, 
    showToast 
  } = useApp();

  const [formState, setFormState] = useState({ ...settings });
  const [activeSection, setActiveSection] = useState('sec-1');
  const [isDirty, setIsDirty] = useState(false);
  const [selectedAuditLog, setSelectedAuditLog] = useState(null);

  // Sync state changes
  const handleChange = (field, value) => {
    setFormState(prev => ({ ...prev, [field]: value }));
    setIsDirty(true);
  };

  const handleSaveSection = (sectionName) => {
    setSettings(formState);
    setIsDirty(false);
    logAudit('UPDATE_SETTINGS_SECTION', 'Pengaturan Admin', 'SystemSetting', sectionName, {}, { section: sectionName });
    showToast(`Pengaturan [${sectionName}] berhasil disimpan!`, 'success', 'Pengaturan Diperbarui');
  };

  const handleSaveAll = () => {
    setSettings(formState);
    setIsDirty(false);
    logAudit('UPDATE_ALL_SETTINGS', 'Pengaturan Admin', 'SystemSetting', 'ALL_9_SECTIONS', {}, formState);
    showToast('Seluruh 9 bagian pengaturan berhasil disimpan & diterapkan ke sistem!', 'success', 'Pengaturan Tersimpan');
  };

  const sections = [
    { id: 'sec-1', label: '1. Pengaturan Umum', icon: Sliders },
    { id: 'sec-2', label: '2. Workflow Lomba', icon: GitPullRequest },
    { id: 'sec-3', label: '3. Notifikasi', icon: Bell },
    { id: 'sec-4', label: '4. Hak Akses (RBAC)', icon: ShieldCheck },
    { id: 'sec-5', label: '5. Audit Trail & Log', icon: FileText },
    { id: 'sec-6', label: '6. Email Reminder', icon: Mail },
    { id: 'sec-7', label: '7. Branding & Identitas', icon: Palette },
    { id: 'sec-8', label: '8. Tanggal Periode', icon: Calendar },
    { id: 'sec-9', label: '9. Template Approval', icon: Stamp }
  ];

  const scrollToSection = (id) => {
    setActiveSection(id);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      const elementPosition = elementRect - bodyRect;
      const offsetPosition = elementPosition - offset;

      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <div className="page-wrapper" style={{ display: 'flex', flexDirection: 'column', gap: '2rem', position: 'relative' }}>
      
      {/* Header */}
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: '1rem' }}>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
            <Settings size={24} color="var(--brand-blue)" />
            <h1 style={{ fontSize: '1.75rem', fontWeight: 800 }}>Pengaturan Administrator</h1>
          </div>
          <p style={{ fontSize: '0.875rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
            Konfigurasi terpadu tata kelola, hak akses, audit trail, dan parameter sistem IAKA HUB 360°.
          </p>
        </div>

        <div style={{ display: 'flex', gap: '0.75rem' }}>
          <button 
            className="btn btn-secondary"
            onClick={() => {
              if (window.confirm('Reset seluruh konfigurasi ke nilai default pabrikan PERURI?')) {
                setFormState(settings);
                showToast('Pengaturan telah di-reset ke nilai default!', 'warning', 'Reset Default');
              }
            }}
          >
            <RotateCcw size={15} />
            <span>Reset Default</span>
          </button>
          
          <button 
            className="btn btn-primary"
            onClick={handleSaveAll}
            style={{ boxShadow: '0 4px 12px rgba(0, 82, 204, 0.3)' }}
          >
            <Save size={15} />
            <span>Simpan Seluruh Pengaturan</span>
          </button>
        </div>
      </div>

      {/* Sticky Table of Contents Navigation */}
      <div className="card" style={{ padding: '0.85rem 1.25rem', marginBottom: '2rem', backgroundColor: '#F8FAFC' }}>
        <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', letterSpacing: '0.05em', marginBottom: '0.5rem' }}>
          Navigasi Menu Pengaturan
        </div>
      </div>

      {/* Main 2-Column: Sticky Mini-Navigation (Left) + 9 Sections Vertically (Right) */}
      <div className="responsive-grid-sidebar">
        
        {/* Sticky Mini-Navigation (PRD Line 701) */}
        <div style={{
          position: 'sticky',
          top: '80px',
          backgroundColor: '#FFFFFF',
          borderRadius: 'var(--radius-md)',
          padding: '1rem',
          border: '1px solid var(--border-light)',
          boxShadow: 'var(--shadow-sm)',
          display: 'flex',
          flexDirection: 'column',
          gap: '0.35rem'
        }}>
          <div style={{ fontSize: '0.75rem', fontWeight: 800, color: 'var(--text-muted)', textTransform: 'uppercase', marginBottom: '0.5rem', letterSpacing: '0.05em' }}>
            Navigasi 9 Bagian Wajib
          </div>

          {sections.map(sec => {
            const isCurrent = activeSection === sec.id;
            const Icon = sec.icon;

            return (
              <button
                key={sec.id}
                onClick={() => scrollToSection(sec.id)}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.6rem',
                  padding: '0.6rem 0.75rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.8125rem',
                  fontWeight: isCurrent ? 700 : 500,
                  backgroundColor: isCurrent ? 'var(--brand-blue-light)' : 'transparent',
                  color: isCurrent ? 'var(--brand-blue)' : 'var(--text-secondary)',
                  textAlign: 'left',
                  transition: 'all 0.15s'
                }}
              >
                <Icon size={16} />
                <span>{sec.label}</span>
              </button>
            );
          })}

          {isDirty && (
            <div style={{ marginTop: '0.75rem', padding: '0.5rem', backgroundColor: '#FFFBEB', borderRadius: 'var(--radius-xs)', border: '1px solid #FDE68A', fontSize: '0.75rem', color: '#92400E', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
              <AlertCircle size={14} color="#F59E0B" />
              <span>Ada perubahan belum disimpan</span>
            </div>
          )}
        </div>

        {/* 9 Vertical Sections Stack (PRD Lines 703-777) */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '2rem' }}>
          
          {/* =========================================================================
              BAGIAN 1: PENGATURAN UMUM
              ========================================================================= */}
          <section id="sec-1" className="card" style={{ scrollMarginTop: '90px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.85rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Sliders size={20} color="var(--brand-blue)" />
                <h3 style={{ fontSize: '1.125rem', fontWeight: 800 }}>1. Pengaturan Umum</h3>
              </div>
              <button onClick={() => handleSaveSection('Pengaturan Umum')} className="btn btn-secondary btn-sm">
                <Save size={13} /> Simpan Bagian 1
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              <div className="form-group">
                <label className="form-label">Nama Resmi Sistem</label>
                <input
                  type="text"
                  className="form-control"
                  value={formState.systemName}
                  onChange={(e) => handleChange('systemName', e.target.value)}
                />
              </div>

              <div className="form-row-3">
                <div className="form-group">
                  <label className="form-label">Bahasa Default</label>
                  <select className="form-control" value={formState.language} onChange={(e) => handleChange('language', e.target.value)}>
                    <option value="Bahasa Indonesia">Bahasa Indonesia (ID)</option>
                    <option value="English">English (EN)</option>
                  </select>
                </div>

                <div className="form-group">
                  <label className="form-label">Zona Waktu</label>
                  <input type="text" className="form-control" value={formState.timezone} readOnly style={{ backgroundColor: '#F8FAFC' }} />
                </div>

                <div className="form-group">
                  <label className="form-label">Format Tanggal</label>
                  <input type="text" className="form-control" value={formState.dateFormat} onChange={(e) => handleChange('dateFormat', e.target.value)} />
                </div>
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.75rem', backgroundColor: '#F8FAFC', padding: '1rem', borderRadius: 'var(--radius-sm)' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', cursor: 'pointer', fontSize: '0.8125rem' }}>
                  <input type="checkbox" checked={formState.enableMultiUnit} onChange={(e) => handleChange('enableMultiUnit', e.target.checked)} />
                  <span><strong>Aktivasi Multi-Unit Kerja</strong> (Kolaborasi tim lintas divisi)</span>
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', cursor: 'pointer', fontSize: '0.8125rem' }}>
                  <input type="checkbox" checked={formState.enableMultiStageScoring} onChange={(e) => handleChange('enableMultiStageScoring', e.target.checked)} />
                  <span><strong>Aktivasi Penilaian Multi-Tahap</strong> (Screening, Penilaian Juri Mandiri, dan Sidang Pleno)</span>
                </label>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', cursor: 'pointer', fontSize: '0.8125rem' }}>
                  <input type="checkbox" checked={formState.enableSimilarityCheck} onChange={(e) => handleChange('enableSimilarityCheck', e.target.checked)} />
                  <span><strong>Aktivasi NLP Similarity Check</strong> (Deteksi otomatis kemiripan berkas)</span>
                </label>
              </div>
            </div>
          </section>

          {/* =========================================================================
              BAGIAN 2: WORKFLOW LOMBA
              ========================================================================= */}
          <section id="sec-2" className="card" style={{ scrollMarginTop: '90px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.85rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <GitPullRequest size={20} color="var(--brand-violet)" />
                <h3 style={{ fontSize: '1.125rem', fontWeight: 800 }}>2. Workflow Lomba & Tahapan</h3>
              </div>
              <button onClick={() => handleSaveSection('Workflow Lomba')} className="btn btn-secondary btn-sm">
                <Save size={13} /> Simpan Bagian 2
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {formState.stages.map((stg, idx) => (
                  <div
                    key={stg.id}
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      padding: '0.75rem 1rem',
                      borderRadius: 'var(--radius-sm)',
                      backgroundColor: '#F8FAFC',
                      border: '1px solid var(--border-light)',
                      fontSize: '0.8125rem'
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
                      <span style={{ fontWeight: 800, color: 'var(--brand-blue)' }}>{idx + 1}.</span>
                      <strong>{stg.name}</strong>
                    </div>
                    <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', cursor: 'pointer', fontSize: '0.75rem' }}>
                      <input type="checkbox" checked={stg.active} onChange={() => {
                        const updated = formState.stages.map(s => s.id === stg.id ? { ...s, active: !s.active } : s);
                        handleChange('stages', updated);
                      }} />
                      <span>{stg.active ? 'Aktif' : 'Nonaktif'}</span>
                    </label>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* =========================================================================
              BAGIAN 3: NOTIFIKASI
              ========================================================================= */}
          <section id="sec-3" className="card" style={{ scrollMarginTop: '90px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.85rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Bell size={20} color="var(--brand-blue)" />
                <h3 style={{ fontSize: '1.125rem', fontWeight: 800 }}>3. Notifikasi & Trigger Sistem</h3>
              </div>
              <button onClick={() => handleSaveSection('Notifikasi')} className="btn btn-secondary btn-sm">
                <Save size={13} /> Simpan Bagian 3
              </button>
            </div>

            <div className="table-container" style={{ border: 'none' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Jenis Pemicu Event (Trigger)</th>
                    <th style={{ textAlign: 'center' }}>In-App Alert</th>
                    <th style={{ textAlign: 'center' }}>Email Gateway</th>
                  </tr>
                </thead>
                <tbody>
                  {[
                    { key: 'notifyNewProposal', label: 'Proposal Baru Disubmit' },
                    { key: 'notifyFeedback', label: 'Permintaan Klarifikasi / Feedback' },
                    { key: 'notifyScoreUpdate', label: 'Pembaruan Nilai Juri' },
                    { key: 'notifyWinnerAnnounce', label: 'Pengumuman Pemenang Resmi' },
                    { key: 'notifySimilarityAlert', label: 'Similarity High Alert' }
                  ].map(notif => (
                    <tr key={notif.key}>
                      <td><strong>{notif.label}</strong></td>
                      <td style={{ textAlign: 'center' }}>
                        <input
                          type="checkbox"
                          checked={formState[notif.key]?.inApp}
                          onChange={(e) => handleChange(notif.key, { ...formState[notif.key], inApp: e.target.checked })}
                        />
                      </td>
                      <td style={{ textAlign: 'center' }}>
                        <input
                          type="checkbox"
                          checked={formState[notif.key]?.email}
                          onChange={(e) => handleChange(notif.key, { ...formState[notif.key], email: e.target.checked })}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* =========================================================================
              BAGIAN 4: HAK AKSES & RBAC
              ========================================================================= */}
          <section id="sec-4" className="card" style={{ scrollMarginTop: '90px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.85rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <ShieldCheck size={20} color="var(--brand-violet)" />
                <h3 style={{ fontSize: '1.125rem', fontWeight: 800 }}>4. Hak Akses Pengguna (RBAC Matrix)</h3>
              </div>
              <button onClick={() => handleSaveSection('Hak Akses')} className="btn btn-secondary btn-sm">
                <Save size={13} /> Simpan Bagian 4
              </button>
            </div>

            <div className="table-container" style={{ border: 'none' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Nama Akun</th>
                    <th>Email PERURI</th>
                    <th>Peran (Role)</th>
                    <th>Unit Kerja</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {formState.users.map(u => (
                    <tr key={u.id}>
                      <td><strong>{u.name}</strong></td>
                      <td><code style={{ fontSize: '0.75rem' }}>{u.email}</code></td>
                      <td><span className="badge badge-purple">{u.role}</span></td>
                      <td>{u.unit}</td>
                      <td><span className="badge badge-success">{u.status}</span></td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* =========================================================================
              BAGIAN 5: AUDIT TRAIL & DIFF
              ========================================================================= */}
          <section id="sec-5" className="card" style={{ scrollMarginTop: '90px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.85rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <FileText size={20} color="var(--brand-blue)" />
                <h3 style={{ fontSize: '1.125rem', fontWeight: 800 }}>5. Audit Trail Log (Immutable Records)</h3>
              </div>
              <button
                onClick={() => showToast('Audit log berhasil diekspor untuk kebutuhan audit kepatuhan!', 'success')}
                className="btn btn-secondary btn-sm"
              >
                <Download size={13} /> Export Log
              </button>
            </div>

            <div className="table-container" style={{ border: 'none', maxHeight: '280px', overflowY: 'auto' }}>
              <table className="table">
                <thead>
                  <tr>
                    <th>Waktu (Asia/Jakarta)</th>
                    <th>Aktor</th>
                    <th>Modul</th>
                    <th>Aksi</th>
                    <th>Target ID</th>
                    <th style={{ textAlign: 'right' }}>Diff JSON</th>
                  </tr>
                </thead>
                <tbody>
                  {auditLogs.slice(0, 6).map(log => (
                    <tr key={log.id}>
                      <td style={{ fontSize: '0.75rem', whiteSpace: 'nowrap' }}>{log.timestamp}</td>
                      <td><strong style={{ fontSize: '0.78125rem' }}>{log.actor}</strong></td>
                      <td>{log.module}</td>
                      <td><code style={{ fontSize: '0.725rem', color: 'var(--brand-blue)' }}>{log.action}</code></td>
                      <td>{log.entityId}</td>
                      <td style={{ textAlign: 'right' }}>
                        <button
                          onClick={() => setSelectedAuditLog(log)}
                          className="btn btn-outline btn-sm"
                          style={{ padding: '0.2rem 0.5rem', fontSize: '0.7rem' }}
                        >
                          <Eye size={12} />
                          <span>View Diff</span>
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>

          {/* =========================================================================
              BAGIAN 6: EMAIL REMINDER
              ========================================================================= */}
          <section id="sec-6" className="card" style={{ scrollMarginTop: '90px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.85rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Mail size={20} color="var(--brand-violet)" />
                <h3 style={{ fontSize: '1.125rem', fontWeight: 800 }}>6. Email Reminder & Template Notifikasi</h3>
              </div>
              <button onClick={() => handleSaveSection('Email Reminder')} className="btn btn-secondary btn-sm">
                <Save size={13} /> Simpan Bagian 6
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="form-row-3">
                <div className="form-group">
                  <label className="form-label">Jam Pengiriman</label>
                  <input type="text" className="form-control" value={formState.reminderTime} onChange={(e) => handleChange('reminderTime', e.target.value)} />
                </div>
                <div className="form-group">
                  <label className="form-label">Hari Pengiriman</label>
                  <input type="text" className="form-control" value={formState.reminderDays.join(', ')} readOnly style={{ backgroundColor: '#F8FAFC' }} />
                </div>
                <div className="form-group">
                  <label className="form-label">Status Reminder</label>
                  <select className="form-control" value={formState.reminderActive ? '1' : '0'} onChange={(e) => handleChange('reminderActive', e.target.value === '1')}>
                    <option value="1">Aktif Otomatis</option>
                    <option value="0">Nonaktif</option>
                  </select>
                </div>
              </div>

              <div className="form-group">
                <label className="form-label">Template Pesan Email Reminder</label>
                <textarea
                  className="form-control"
                  rows={4}
                  value={formState.reminderTemplate}
                  onChange={(e) => handleChange('reminderTemplate', e.target.value)}
                />
                <div className="form-hint">Placeholder yang didukung: {`{{nama_inovator}}, {{nomor_proposal}}, {{judul_proposal}}, {{deadline}}`}</div>
              </div>
            </div>
          </section>

          {/* =========================================================================
              BAGIAN 7: BRANDING & IDENTITAS
              ========================================================================= */}
          <section id="sec-7" className="card" style={{ scrollMarginTop: '90px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.85rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Palette size={20} color="var(--brand-blue)" />
                <h3 style={{ fontSize: '1.125rem', fontWeight: 800 }}>7. Branding & Identitas Visual PERURI</h3>
              </div>
              <button onClick={() => handleSaveSection('Branding')} className="btn btn-secondary btn-sm">
                <Save size={13} /> Simpan Bagian 7
              </button>
            </div>

            <div className="form-row-2" style={{ alignItems: 'center' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem', backgroundColor: '#F8FAFC', padding: '1.25rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }}>
                <img src="/logo-peruri.png" alt="Logo PERURI" style={{ height: '45px', objectFit: 'contain' }} />
                <div>
                  <div style={{ fontWeight: 700, fontSize: '0.875rem' }}>Logo Resmi PERURI Terbaru</div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Brand asset resmi terverifikasi</div>
                </div>
              </div>

              <div style={{ display: 'flex', gap: '0.75rem' }}>
                {[
                  { name: 'Navy', hex: formState.brandNavy },
                  { name: 'Blue', hex: formState.brandBlue },
                  { name: 'Violet', hex: formState.brandViolet },
                  { name: 'Magenta', hex: formState.brandMagenta }
                ].map(c => (
                  <div key={c.name} style={{ textAlign: 'center', flex: 1 }}>
                    <div style={{ height: '36px', borderRadius: 'var(--radius-sm)', backgroundColor: c.hex, boxShadow: 'var(--shadow-sm)' }} />
                    <div style={{ fontSize: '0.7rem', fontWeight: 700, marginTop: '0.25rem' }}>{c.name}</div>
                    <code style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>{c.hex}</code>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* =========================================================================
              BAGIAN 8: TANGGAL PERIODE
              ========================================================================= */}
          <section id="sec-8" className="card" style={{ scrollMarginTop: '90px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.85rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Calendar size={20} color="var(--brand-violet)" />
                <h3 style={{ fontSize: '1.125rem', fontWeight: 800 }}>8. Konfigurasi Tanggal & Periode Lomba</h3>
              </div>
              <button onClick={() => handleSaveSection('Tanggal Periode')} className="btn btn-secondary btn-sm">
                <Save size={13} /> Simpan Bagian 8
              </button>
            </div>

            <div className="form-row-3">
              <div className="form-group">
                <label className="form-label">Tahun Aktif</label>
                <input type="number" className="form-control" value={formState.activeYear} onChange={(e) => handleChange('activeYear', parseInt(e.target.value))} />
              </div>
              <div className="form-group">
                <label className="form-label">Batas Pengajuan (Submit)</label>
                <input type="date" className="form-control" value={formState.submissionDeadline} onChange={(e) => handleChange('submissionDeadline', e.target.value)} />
              </div>
              <div className="form-group">
                <label className="form-label">Batas Penilaian Dewan Juri</label>
                <input type="date" className="form-control" value={formState.reviewDeadline} onChange={(e) => handleChange('reviewDeadline', e.target.value)} />
              </div>
            </div>
          </section>

          {/* =========================================================================
              BAGIAN 9: TEMPLATE APPROVAL
              ========================================================================= */}
          <section id="sec-9" className="card" style={{ scrollMarginTop: '90px' }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.25rem', borderBottom: '1px solid var(--border-light)', paddingBottom: '0.85rem' }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                <Stamp size={20} color="var(--brand-blue)" />
                <h3 style={{ fontSize: '1.125rem', fontWeight: 800 }}>9. Template Surat & SK Approval</h3>
              </div>
              <button onClick={() => handleSaveSection('Template Approval')} className="btn btn-secondary btn-sm">
                <Save size={13} /> Simpan Bagian 9
              </button>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {formState.approvalTemplates.map((tpl, idx) => (
                <div key={tpl.id} style={{ backgroundColor: '#F8FAFC', padding: '1.25rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }}>
                  <div style={{ fontWeight: 700, fontSize: '0.9375rem', color: 'var(--brand-blue)', marginBottom: '0.25rem' }}>
                    {idx + 1}. {tpl.nama}
                  </div>
                  <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginBottom: '0.75rem' }}>
                    {tpl.deskripsi}
                  </div>
                  <textarea
                    className="form-control"
                    rows={3}
                    value={tpl.content}
                    onChange={(e) => {
                      const updated = formState.approvalTemplates.map(t => t.id === tpl.id ? { ...t, content: e.target.value } : t);
                      handleChange('approvalTemplates', updated);
                    }}
                  />
                </div>
              ))}
            </div>
          </section>

        </div>

      </div>

      {/* Modal View Audit Diff */}
      {selectedAuditLog && (
        <Modal
          isOpen={!!selectedAuditLog}
          onClose={() => setSelectedAuditLog(null)}
          title={`Audit Trail Diff: ${selectedAuditLog.id}`}
          maxWidth="680px"
          footer={<button onClick={() => setSelectedAuditLog(null)} className="btn btn-secondary btn-sm">Tutup</button>}
        >
          <div style={{ fontSize: '0.8125rem', display: 'flex', flexDirection: 'column', gap: '1rem' }}>
            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '0.5rem', backgroundColor: '#F8FAFC', padding: '0.75rem', borderRadius: '4px' }}>
              <div>Aktor: <strong>{selectedAuditLog.actor}</strong></div>
              <div>Aksi: <code>{selectedAuditLog.action}</code></div>
              <div>Modul: {selectedAuditLog.module}</div>
              <div>Waktu: {selectedAuditLog.timestamp}</div>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem' }}>
              <div>
                <strong style={{ color: '#EF4444', display: 'block', marginBottom: '0.35rem' }}>Before (Sebelum):</strong>
                <pre style={{ backgroundColor: '#FEF2F2', padding: '0.75rem', borderRadius: '4px', fontSize: '0.75rem', overflowX: 'auto', border: '1px solid #FECACA' }}>
                  {selectedAuditLog.beforeJson}
                </pre>
              </div>

              <div>
                <strong style={{ color: '#10B981', display: 'block', marginBottom: '0.35rem' }}>After (Sesudah):</strong>
                <pre style={{ backgroundColor: '#ECFDF5', padding: '0.75rem', borderRadius: '4px', fontSize: '0.75rem', overflowX: 'auto', border: '1px solid #A7F3D0' }}>
                  {selectedAuditLog.afterJson}
                </pre>
              </div>
            </div>
          </div>
        </Modal>
      )}

    </div>
  );
};
