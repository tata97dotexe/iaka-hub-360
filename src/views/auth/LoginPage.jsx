import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import {
  Lock,
  User,
  ArrowRight,
  ShieldCheck,
  Eye,
  EyeOff,
  Sparkles,
  Award,
  Search,
  Sliders,
  Building2,
  ChevronLeft,
  KeyRound,
  CheckCircle2,
  AlertCircle,
  HelpCircle
} from 'lucide-react';

export const LoginPage = () => {
  const { loginUser, setActivePage, users } = useApp();

  const [npkOrEmail, setNpkOrEmail] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState('innovator'); // default active tab
  const [errorMessage, setErrorMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  // 5 User Categories definition
  const userCategories = [
    {
      id: 'innovator',
      title: 'Inovator / Peserta',
      npk: '108422',
      email: 'andi.pratama@peruri.co.id',
      name: 'Andi Pratama, S.T.',
      unit: 'Divisi Produksi Uang RI',
      icon: User,
      color: '#0052CC',
      bgColor: '#EFF6FF',
      landingDesc: 'Akses Form Proposal Baru & Monitoring Timeline Lomba'
    },
    {
      id: 'jury',
      title: 'Dewan Juri IAKA',
      npk: '104519',
      email: 'hendro.w@peruri.co.id',
      name: 'Dr. Ir. Hendro Wicaksono, M.Sc.',
      unit: 'Direktorat Operasi',
      icon: Award,
      color: '#6C5CE7',
      bgColor: '#F5F3FF',
      landingDesc: 'Akses Input Skor Rubric & Klasemen Penilaian'
    },
    {
      id: 'reviewer',
      title: 'Reviewer Compliance',
      npk: '106830',
      email: 'pratomo.comp@peruri.co.id',
      name: 'Dr. Pratomo, S.Kom., M.T.',
      unit: 'Divisi Pengawasan Internal',
      icon: Search,
      color: '#0D9488',
      bgColor: '#F0FDFA',
      landingDesc: 'Akses Telaah Similarity NLP & Review Queue'
    },
    {
      id: 'admin_psp',
      title: 'Admin PSP (Koordinator)',
      npk: '102144',
      email: 'admin.psp@peruri.co.id',
      name: 'Bambang Hariyanto, S.E.',
      unit: 'Divisi Pengembangan Sistem & Prosedur',
      icon: ShieldCheck,
      color: '#E84393',
      bgColor: '#FDF2F8',
      landingDesc: 'Akses Master Repository, Pelaporan & Penetapan Sidang Pleno'
    },
    {
      id: 'admin_it',
      title: 'Admin IT (Super Admin)',
      npk: '101007',
      email: 'sysadmin@peruri.co.id',
      name: 'Fajar Nugraha, S.Kom.',
      unit: 'Divisi IT Enterprise & Infrastruktur',
      icon: Sliders,
      color: '#D97706',
      bgColor: '#FFFBEB',
      landingDesc: 'Akses Sinkronisasi Master Data, Backup & Pengaturan'
    }
  ];

  const handleSelectQuickAccount = (cat) => {
    setSelectedCategory(cat.id);
    setNpkOrEmail(cat.npk);
    setPassword('password123');
    setErrorMessage('');
  };

  const handleFormSubmit = (e) => {
    e.preventDefault();
    setErrorMessage('');

    if (!npkOrEmail.trim()) {
      setErrorMessage('Nomor Pokok (NP) atau Email PERURI wajib diisi.');
      return;
    }
    if (!password) {
      setErrorMessage('Kata sandi wajib diisi.');
      return;
    }

    setIsLoading(true);
    setTimeout(() => {
      const res = loginUser(npkOrEmail, password);
      setIsLoading(false);
      if (!res.success) {
        setErrorMessage(res.error || 'NP atau Kata Sandi tidak cocok.');
      }
    }, 400);
  };

  return (
    <div style={{
      minHeight: 'calc(100vh - 120px)',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center',
      padding: '2rem 1.5rem',
      backgroundColor: '#F8FAFC'
    }}>
      <div style={{
        maxWidth: '1080px',
        width: '100%',
        backgroundColor: '#FFFFFF',
        borderRadius: 'var(--radius-xl)',
        boxShadow: '0 20px 40px -15px rgba(10, 25, 47, 0.12), 0 0 0 1px rgba(0, 0, 0, 0.05)',
        overflow: 'hidden',
        display: 'grid',
        gridTemplateColumns: 'repeat(auto-fit, minmax(280px, 1fr))'
      }}>
        {/* Left Side: Brand Information & Quick 5 Roles Picker */}
        <div style={{
          background: 'linear-gradient(145deg, #0A192F 0%, #112240 60%, #0052CC 100%)',
          padding: '2.5rem',
          color: '#FFFFFF',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          position: 'relative',
          overflow: 'hidden'
        }}>
          {/* Subtle glow */}
          <div style={{
            position: 'absolute',
            bottom: '-60px',
            right: '-60px',
            width: '240px',
            height: '240px',
            background: 'radial-gradient(circle, rgba(108, 92, 231, 0.35) 0%, rgba(0, 82, 204, 0) 70%)',
            borderRadius: '50%',
            pointerEvents: 'none'
          }} />

          <div>
            {/* Top Back Link */}
            <button
              onClick={() => setActivePage('public-dashboard')}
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
                border: '1px solid rgba(255, 255, 255, 0.12)',
                transition: 'background 0.15s'
              }}
            >
              <ChevronLeft size={14} />
              <span>Kembali</span>
            </button>

            {/* Brand Logo & Title */}
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '1.25rem' }}>
              <img
                src="/logo-peruri.png"
                alt="PERURI"
                style={{ height: '36px', filter: 'brightness(0) invert(1)' }}
                onError={(e) => { e.target.style.display = 'none'; }}
              />
              <div style={{ height: '24px', width: '1px', backgroundColor: 'rgba(255, 255, 255, 0.2)' }} />
              <div style={{ fontSize: '0.75rem', fontWeight: 700, color: '#93C5FD', letterSpacing: '0.08em' }}>
                IAKA HUB 360°
              </div>
            </div>

            <h1 style={{ fontSize: '1.75rem', fontWeight: 800, lineHeight: 1.3, marginBottom: '0.75rem', color: '#FFFFFF' }}>
              Portal Masuk IAKA Hub 360°
            </h1>
            <p style={{ fontSize: '0.875rem', color: '#CBD5E1', lineHeight: 1.5, marginBottom: '2rem' }}>
              Gunakan Nomor Pokok (NP) PERURI untuk mengakses modul sesuai kewenangan 5 kategori user.
            </p>

            {/* Quick Demo Selector for 5 User Categories */}
            <div>
              <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#BAE6FD', textTransform: 'uppercase', letterSpacing: '0.08em', marginBottom: '0.75rem' }}>
                Pilih Akun Demo (Otomatis Terisi):
              </div>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem' }}>
                {userCategories.map(cat => {
                  const isSelected = selectedCategory === cat.id;
                  const Icon = cat.icon;
                  return (
                    <div
                      key={cat.id}
                      onClick={() => handleSelectQuickAccount(cat)}
                      style={{
                        padding: '0.65rem 0.85rem',
                        borderRadius: 'var(--radius-sm)',
                        backgroundColor: isSelected ? 'rgba(255, 255, 255, 0.16)' : 'rgba(255, 255, 255, 0.05)',
                        border: isSelected ? '1px solid #38BDF8' : '1px solid rgba(255, 255, 255, 0.08)',
                        cursor: 'pointer',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        transition: 'all 0.15s'
                      }}
                    >
                      <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem' }}>
                        <div style={{
                          width: '28px',
                          height: '28px',
                          borderRadius: '6px',
                          backgroundColor: cat.bgColor,
                          color: cat.color,
                          display: 'flex',
                          alignItems: 'center',
                          justifyContent: 'center',
                          flexShrink: 0
                        }}>
                          <Icon size={16} />
                        </div>
                        <div>
                          <div style={{ fontSize: '0.8125rem', fontWeight: 700, color: '#FFFFFF' }}>
                            {cat.title}
                          </div>
                          <div style={{ fontSize: '0.7rem', color: '#94A3B8' }}>
                            NP: <strong>{cat.npk}</strong> • {cat.name.split(',')[0]}
                          </div>
                        </div>
                      </div>

                      {isSelected ? (
                        <CheckCircle2 size={16} color="#38BDF8" />
                      ) : (
                        <span style={{ fontSize: '0.65rem', color: '#BAE6FD', backgroundColor: 'rgba(255,255,255,0.08)', padding: '0.15rem 0.4rem', borderRadius: '4px' }}>
                          Pilih
                        </span>
                      )}
                    </div>
                  );
                })}
              </div>
            </div>
          </div>

          <div style={{ marginTop: '2rem', fontSize: '0.75rem', color: '#94A3B8', borderTop: '1px solid rgba(255, 255, 255, 0.1)', paddingTop: '1rem' }}>
            Dilindungi oleh Kebijakan Hak Cipta & Keamanan Informasi PERURI 2026.
          </div>
        </div>

        {/* Right Side: Interactive Login Form */}
        <div style={{ padding: '2.5rem', display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          <div style={{ maxWidth: '420px', width: '100%', margin: '0 auto' }}>
            <div style={{ marginBottom: '1.75rem' }}>
              <div style={{ display: 'inline-flex', alignItems: 'center', gap: '0.35rem', fontSize: '0.75rem', fontWeight: 700, color: '#0052CC', backgroundColor: '#EFF6FF', padding: '0.25rem 0.6rem', borderRadius: 'var(--radius-full)', marginBottom: '0.5rem' }}>
                <KeyRound size={12} />
                <span>Single Sign-On (SSO) PERURI</span>
              </div>
              <h2 style={{ fontSize: '1.5rem', fontWeight: 800, color: 'var(--text-primary)' }}>
                Masuk ke Akun Anda
              </h2>
              <p style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', marginTop: '0.25rem' }}>
                Masukkan NP dan kata sandi Anda.
              </p>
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

            <form onSubmit={handleFormSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem' }}>
              {/* NP / Email Input */}
              <div className="form-group">
                <label className="form-label" style={{ fontWeight: 700, fontSize: '0.8125rem' }}>
                  NP / Email PERURI <span className="required">*</span>
                </label>
                <div style={{ position: 'relative' }}>
                  <input
                    type="text"
                    className="form-control"
                    placeholder="Contoh: 108422 atau nama@peruri.co.id"
                    value={npkOrEmail}
                    onChange={(e) => setNpkOrEmail(e.target.value)}
                    style={{ paddingLeft: '2.5rem' }}
                    required
                  />
                  <div style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }}>
                    <User size={16} />
                  </div>
                </div>
              </div>


              {/* Password Input */}
              <div className="form-group">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.35rem' }}>
                  <label className="form-label" style={{ marginBottom: 0, fontWeight: 700, fontSize: '0.8125rem' }}>
                    Kata Sandi (Password) <span className="required">*</span>
                  </label>
                  <span style={{ fontSize: '0.75rem', color: '#0052CC', fontWeight: 600 }}>
                    Default: password123
                  </span>
                </div>
                <div style={{ position: 'relative' }}>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    className="form-control"
                    placeholder="Masukkan kata sandi..."
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    style={{ paddingLeft: '2.5rem', paddingRight: '2.5rem' }}
                    required
                  />
                  <div style={{ position: 'absolute', left: '0.85rem', top: '50%', transform: 'translateY(-50%)', color: '#94A3B8' }}>
                    <Lock size={16} />
                  </div>
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    style={{
                      position: 'absolute',
                      right: '0.85rem',
                      top: '50%',
                      transform: 'translateY(-50%)',
                      color: '#94A3B8',
                      background: 'none',
                      border: 'none',
                      cursor: 'pointer'
                    }}
                  >
                    {showPassword ? <EyeOff size={16} /> : <Eye size={16} />}
                  </button>
                </div>
              </div>

              {/* Remember Me & Help */}
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', fontSize: '0.8125rem' }}>
                <label style={{ display: 'flex', alignItems: 'center', gap: '0.4rem', color: 'var(--text-secondary)', cursor: 'pointer' }}>
                  <input type="checkbox" defaultChecked />
                  <span>Ingat saya</span>
                </label>
                <button
                  type="button"
                  onClick={() => alert('Untuk bantuan reset kata sandi, hubungi Helpdesk Departemen Pengembangan Aplikasi Enterprise (Ext. 2120 / Helpdesk IT Jakarta).')}
                  style={{ color: '#0052CC', fontWeight: 600, fontSize: '0.78125rem' }}
                >
                  Lupa kata sandi?
                </button>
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
                  marginTop: '0.5rem'
                }}
              >
                {isLoading ? (
                  <span>Memverifikasi Akun...</span>
                ) : (
                  <>
                    <span>Masuk ke Portal IAKA Hub 360°</span>
                    <ArrowRight size={16} />
                  </>
                )}
              </button>
            </form>

            {/* Registration Promo for Inovator */}
            <div style={{
              marginTop: '2rem',
              paddingTop: '1.5rem',
              borderTop: '1px solid var(--border-light)',
              textAlign: 'center',
              fontSize: '0.8125rem',
              color: 'var(--text-secondary)'
            }}>
              <div>
                Belum mendaftarkan tim inovasi Anda?
              </div>
              <button
                onClick={() => setActivePage('register')}
                className="btn btn-outline"
                style={{
                  marginTop: '0.75rem',
                  width: '100%',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  gap: '0.4rem',
                  borderColor: '#0052CC',
                  color: '#0052CC',
                  fontWeight: 700
                }}
              >
                <User size={15} />
                <span>Daftar Akun Baru</span>
              </button>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
};
