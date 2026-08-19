import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  UserPlus,
  User,
  Mail,
  Building2,
  Phone,
  Lock,
  ShieldCheck,
  Sparkles,
  ChevronLeft,
  ArrowRight,
  AlertCircle,
  CheckCircle2,
  Users
} from 'lucide-react';

export const RegisterPage = () => {
  const { registerInovator, setActivePage, masterData } = useApp();

  const [formData, setFormData] = useState({
    npk: '',
    name: '',
    email: '',
    unit: '',
    phone: '',
    teamName: '',
    password: '',
    confirmPassword: '',
    agreeCommitment: false
  });

  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const unitOptions = masterData?.unitKerja || [
    { id: 'U-01', name: 'Divisi Produksi Uang RI' },
    { id: 'U-02', name: 'Divisi Riset & Pengembangan Produk Sekuriti' },
    { id: 'U-03', name: 'Divisi Percetakan Dokumen Sekuriti' },
    { id: 'U-04', name: 'Divisi Quality Assurance & Laboratorium' },
    { id: 'U-05', name: 'Divisi IT Enterprise' },
    { id: 'U-06', name: 'Divisi Teknik & Pemeliharaan' },
    { id: 'U-07', name: 'Divisi Pengembangan Sistem & Prosedur (PSP)' }
  ];

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');

    // Validations
    if (!formData.npk.trim()) {
      setErrorMessage('NP wajib diisi.');
      return;
    }
    if (!/^\d{4,8}$/.test(formData.npk.trim())) {
      setErrorMessage('Format NP tidak valid. Harap masukkan 4-8 digit angka NP resmi PERURI.');
      return;
    }
    if (!formData.name.trim()) {
      setErrorMessage('Nama Lengkap Ketua Tim wajib diisi.');
      return;
    }
    if (!formData.email.trim()) {
      setErrorMessage('Email PERURI wajib diisi.');
      return;
    }
    if (!formData.email.toLowerCase().endsWith('@peruri.co.id')) {
      setErrorMessage('Alamat email harus menggunakan domain resmi PERURI (@peruri.co.id).');
      return;
    }
    if (!formData.password || formData.password.length < 6) {
      setErrorMessage('Kata sandi minimal 6 karakter.');
      return;
    }
    if (formData.password !== formData.confirmPassword) {
      setErrorMessage('Konfirmasi kata sandi tidak cocok.');
      return;
    }
    if (!formData.agreeCommitment) {
      setErrorMessage('Anda wajib menyetujui Pakta Integritas & Kebijakan Hak Cipta PERURI.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      const res = registerInovator(formData);
      setIsLoading(false);
      if (!res.success) {
        setErrorMessage(res.error || 'Pendaftaran gagal.');
      }
    }, 450);
  };

  return (
    <div style={{
      minHeight: 'calc(100vh - 120px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2.5rem 1.5rem',
      backgroundColor: '#F8FAFC'
    }}>
      <div style={{
        maxWidth: '960px',
        width: '100%',
        backgroundColor: '#FFFFFF',
        borderRadius: 'var(--radius-xl)',
        boxShadow: '0 20px 40px -15px rgba(10, 25, 47, 0.12), 0 0 0 1px rgba(0, 0, 0, 0.05)',
        overflow: 'hidden',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))'
      }}>

        {/* Left Side: Information & Guidance */}
        <div style={{
          background: 'linear-gradient(145deg, #0A192F 0%, #112240 60%, #6C5CE7 100%)',
          padding: '2.5rem',
          color: '#FFFFFF',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative'
        }}>
          <div>
            <button
              onClick={() => setActivePage('login')}
              style={{
                display: 'inline-flex',
                alignItems: 'center',
                gap: '0.4rem',
                color: '#BAE6FD',
                fontSize: '0.8125rem',
                fontWeight: 600,
                marginBottom: '2rem',
                backgroundColor: 'rgba(255, 255, 255, 0.08)',
                padding: '0.35rem 0.75rem',
                borderRadius: 'var(--radius-full)',
                border: '1px solid rgba(255, 255, 255, 0.12)'
              }}
            >
              <ChevronLeft size={14} />
              <span>Login</span>
            </button>

            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <img
                src="/logo-peruri.png"
                alt="PERURI"
                style={{ height: '36px', filter: 'brightness(0) invert(1)' }}
                onError={(e) => { e.target.style.display = 'none'; }}
              />
              <div style={{ height: '24px', width: '1px', backgroundColor: 'rgba(255, 255, 255, 0.2)' }} />
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#C4B5FD', letterSpacing: '0.08em' }}>
                REGISTRASI INOVATOR
              </div>
            </div>

            <h1 style={{ fontSize: '1.65rem', fontWeight: 800, lineHeight: 1.3, marginBottom: '0.75rem', color: '#FFFFFF' }}>
              Pendaftaran Akun Ketua Tim Inovator
            </h1>
            <p style={{ fontSize: '0.875rem', color: '#E2E8F0', lineHeight: 1.5, marginBottom: '2rem' }}>
              Daftarkan diri Anda sebagai Ketua Tim untuk mengikuti sertakan gagasan Inovasi atau Kaizen divisi Anda pada ajang Innovation & Kaizen Award (IAKA) 2026.
            </p>

            {/* Checklist Syarat Ketua Tim */}
            <div style={{
              backgroundColor: 'rgba(255, 255, 255, 0.08)',
              borderRadius: 'var(--radius-md)',
              padding: '1.25rem',
              border: '1px solid rgba(255, 255, 255, 0.12)',
              fontSize: '0.8125rem',
              lineHeight: 1.6
            }}>
              <div style={{ fontWeight: 700, color: '#BAE6FD', marginBottom: '0.5rem', display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                <ShieldCheck size={16} />
                <span>Ketentuan Pendaftaran Ketua Tim:</span>
              </div>
              <ul style={{ paddingLeft: '1.25rem', display: 'flex', flexDirection: 'column', gap: '0.35rem', color: '#E2E8F0' }}>
                <li>Memiliki NP aktif di Perum Percetakan Uang RI.</li>
                <li>Satu tim diwakili oleh 1 (satu) Ketua Tim sebagai PIC resmi.</li>
                <li>Anggota tim lainnya dapat ditambahkan langsung di dalam form proposal.</li>
                <li>Akun ini otomatis berhak mengunggah berkas & memantau status seleksi.</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Right Side: Registration Form */}
        <div style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ maxWidth: '440px', width: '100%', margin: '0 auto' }}>
            <div style={{ marginBottom: '1.5rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.75rem', fontWeight: 700, color: '#6C5CE7', backgroundColor: '#F5F3FF', padding: '0.25rem 0.6rem', borderRadius: 'var(--radius-full)', marginBottom: '0.5rem' }}>
                <UserPlus size={12} />
                <span>Formulir Akun Tim Baru</span>
              </div>
              <h2 style={{ fontSize: '1.375rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                Lengkapi Data Ketua Tim
              </h2>
            </div>

            {errorMessage && (
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                backgroundColor: '#FEF2F2',
                color: '#B91C1C',
                padding: '0.75rem 1rem',
                borderRadius: 'var(--radius-sm)',
                fontSize: '0.8125rem',
                border: '1px solid #FECACA',
                marginBottom: '1.25rem'
              }}>
                <AlertCircle size={16} flexShrink={0} />
                <span>{errorMessage}</span>
              </div>
            )}

            <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              {/* Row 1: NP & Nama Lengkap */}
              <div className="form-row-2">
                <div className="form-group">
                  <label className="form-label" style={{ fontSize: '0.78125rem', fontWeight: 700 }}>
                    NP PERURI <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Contoh: 109432"
                    value={formData.npk}
                    onChange={(e) => setFormData({ ...formData, npk: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" style={{ fontSize: '0.78125rem', fontWeight: 700 }}>
                    Nama Lengkap <span className="required">*</span>
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Contoh: Dian Permata"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    required
                  />
                </div>
              </div>

              {/* Email PERURI */}
              <div className="form-group">
                <label className="form-label" style={{ fontSize: '0.78125rem', fontWeight: 700 }}>
                  Email Resmi PERURI (@peruri.co.id) <span className="required">*</span>
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="email"
                    className="form-control"
                    placeholder="nama@peruri.co.id"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    style={{ paddingLeft: '2.5rem' }}
                    required
                  />
                  <div style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }}>
                    <Mail size={15} />
                  </div>
                </div>
              </div>

              {/* Divisi / Unit Kerja */}
              <div className="form-group">
                <label className="form-label" style={{ fontSize: '0.78125rem', fontWeight: 700 }}>
                  Divisi / Unit Kerja <span className="required">*</span>
                </label>
                <select
                  className="form-control"
                  value={formData.unit}
                  onChange={(e) => setFormData({ ...formData, unit: e.target.value })}
                  required
                >
                  {unitOptions.map(u => (
                    <option key={u.id || u.name} value={u.name || u.label}>
                      {u.name || u.label}
                    </option>
                  ))}
                </select>
              </div>

              {/* Nama Tim / Gugus (Opsional) */}
              <div className="form-row-2">
                <div className="form-group">
                  <label className="form-label" style={{ fontSize: '0.78125rem', fontWeight: 700 }}>
                    Nama Tim
                  </label>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Contoh: Tim Visionary"
                    value={formData.teamName}
                    onChange={(e) => setFormData({ ...formData, teamName: e.target.value })}
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" style={{ fontSize: '0.78125rem', fontWeight: 700 }}>
                    Nomor WhatsApp / HP
                  </label>
                  <input
                    type="tel"
                    className="form-control"
                    placeholder="0812xxxxxxx"
                    value={formData.phone}
                    onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  />
                </div>
              </div>

              {/* Password & Confirm Password */}
              <div className="form-row-2">
                <div className="form-group">
                  <label className="form-label" style={{ fontSize: '0.78125rem', fontWeight: 700 }}>
                    Kata Sandi <span className="required">*</span>
                  </label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Minimal 6 karakter"
                    value={formData.password}
                    onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" style={{ fontSize: '0.78125rem', fontWeight: 700 }}>
                    Konfirmasi Sandi <span className="required">*</span>
                  </label>
                  <input
                    type="password"
                    className="form-control"
                    placeholder="Ulangi sandi"
                    value={formData.confirmPassword}
                    onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                    required
                  />
                </div>
              </div>

              {/* Checkbox Pakta Integritas */}
              <div style={{ backgroundColor: '#F8FAFC', padding: '0.75rem', borderRadius: 'var(--radius-sm)', border: '1px solid var(--border-light)' }}>
                <label style={{ display: 'flex', alignItems: 'flex-start', gap: '0.5rem', fontSize: '0.75rem', color: 'var(--text-secondary)', cursor: 'pointer', lineHeight: 1.4 }}>
                  <input
                    type="checkbox"
                    checked={formData.agreeCommitment}
                    onChange={(e) => setFormData({ ...formData, agreeCommitment: e.target.checked })}
                    style={{ marginTop: '0.2rem' }}
                    required
                  />
                  <span>
                    Saya menyatakan data NP dan identitas ketua tim adalah sah serta berkomitmen mematuhi ketentuan hak cipta & etika lomba IAKA 360° PERURI.
                  </span>
                </label>
              </div>


              {/* Submit Button */}
              <button
                type="submit"
                disabled={isLoading}
                className="btn btn-primary"
                style={{
                  width: '100%',
                  padding: '0.75rem',
                  fontSize: '0.9375rem',
                  fontWeight: 700,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.5rem',
                  marginTop: '0.5rem',
                  background: 'linear-gradient(135deg, #0052CC 0%, #6C5CE7 100%)'
                }}
              >
                {isLoading ? (
                  <span>Mendaftarkan Akun...</span>
                ) : (
                  <>
                    <UserPlus size={16} />
                    <span>Daftarkan Akun Tim Inovator</span>
                  </>
                )}
              </button>
            </form>

            <div style={{ textAlign: 'center', marginTop: '1.25rem', fontSize: '0.8125rem' }}>
              <span style={{ color: 'var(--text-muted)' }}>Sudah terdaftar sebelumnya? </span>
              <button
                onClick={() => setActivePage('login')}
                style={{ color: '#0052CC', fontWeight: 700 }}
              >
                Masuk di sini
              </button>
            </div>

          </div>
        </div>

      </div>
    </div>
  );
};
