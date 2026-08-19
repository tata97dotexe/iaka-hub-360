import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  LogIn,
  LogOut,
  Menu
} from 'lucide-react';

export const Navbar = () => {
  const {
    currentUser,
    logoutUser,
    setActivePage,
    isSidebarOpen,
    toggleSidebar
  } = useApp();

  return (
    <header style={{
      backgroundColor: '#FFFFFF',
      borderBottom: '1px solid var(--border-light)',
      position: 'sticky',
      top: 0,
      zIndex: 1100,
      boxShadow: '0 2px 8px rgba(10, 25, 47, 0.04)'
    }}>
      <div style={{
        maxWidth: '1440px',
        margin: '0 auto',
        padding: '0.75rem 1.25rem',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        flexWrap: 'nowrap',
        gap: '0.75rem',
        boxSizing: 'border-box'
      }}>

        {/* Left: Hamburger Menu (Hanya saat login) + Brand Logo & Title */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', minWidth: 0, flexShrink: 1 }}>

          {/* Hamburger Menu Strip 3 Button (Hanya jika login) */}
          {currentUser && (
            <button
              onClick={toggleSidebar}
              title={isSidebarOpen ? "Tutup Menu Samping" : "Buka Menu Samping"}
              aria-label="Toggle Menu"
              style={{
                width: '38px',
                height: '38px',
                borderRadius: 'var(--radius-sm)',
                backgroundColor: isSidebarOpen ? '#F1F5F9' : '#EFF6FF',
                border: '1px solid var(--border-medium)',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: isSidebarOpen ? 'var(--text-primary)' : 'var(--brand-blue)',
                transition: 'all 0.15s ease',
                cursor: 'pointer',
                flexShrink: 0
              }}
              onMouseEnter={(e) => e.currentTarget.style.backgroundColor = '#E2E8F0'}
              onMouseLeave={(e) => e.currentTarget.style.backgroundColor = isSidebarOpen ? '#F1F5F9' : '#EFF6FF'}
            >
              <Menu size={20} />
            </button>
          )}

          {/* PERURI Logo & System Title */}
          <div
            onClick={() => setActivePage('public-dashboard')}
            style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', cursor: 'pointer', minWidth: 0 }}
          >
            <img
              src="/logo-peruri.png"
              alt="Logo PERURI"
              style={{ height: '32px', objectFit: 'contain', flexShrink: 0 }}
              onError={(e) => {
                e.target.style.display = 'none';
              }}
            />
            <div style={{ height: '22px', width: '1.5px', backgroundColor: 'var(--border-medium)', flexShrink: 0 }} />
            <div style={{ minWidth: 0 }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.35rem', flexWrap: 'nowrap' }}>
                <span style={{
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 800,
                  fontSize: '1.05rem',
                  letterSpacing: '-0.02em',
                  background: 'linear-gradient(135deg, #0A192F 0%, #0052CC 100%)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                  whiteSpace: 'nowrap'
                }}>
                  IAKA HUB 360°
                </span>
                <span style={{
                  fontSize: '0.6rem',
                  fontWeight: 700,
                  padding: '0.1rem 0.35rem',
                  backgroundColor: 'var(--brand-violet-light)',
                  color: 'var(--brand-violet)',
                  borderRadius: 'var(--radius-full)',
                  border: '1px solid rgba(108, 92, 231, 0.2)',
                  flexShrink: 0
                }}>
                  PERURI
                </span>
              </div>
              <div className="hide-mobile" style={{ fontSize: '0.6875rem', fontWeight: 500, color: 'var(--text-secondary)', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
                Repositori Inovasi & Kaizen
              </div>
            </div>
          </div>
        </div>

        {/* Right: Public Badge OR User Profile */}
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.65rem', flexShrink: 0 }}>
          {!currentUser ? (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
              <button
                onClick={() => setActivePage('login')}
                className="btn btn-primary btn-sm"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.4rem',
                  fontWeight: 700,
                  backgroundColor: '#0052CC',
                  padding: '0.45rem 0.85rem',
                  borderRadius: 'var(--radius-sm)',
                  fontSize: '0.8125rem',
                  whiteSpace: 'nowrap'
                }}
              >
                <LogIn size={14} />
                <span>Login <span className="hide-mobile">Karyawan</span></span>
              </button>
            </div>
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
              <div style={{
                display: 'flex',
                alignItems: 'center',
                gap: '0.5rem',
                backgroundColor: '#F8FAFC',
                padding: '0.25rem 0.65rem',
                borderRadius: 'var(--radius-md)',
                border: '1px solid var(--border-light)'
              }}>
                <div style={{
                  width: '28px',
                  height: '28px',
                  borderRadius: '50%',
                  backgroundColor: '#0052CC',
                  color: '#FFFFFF',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  fontSize: '0.75rem',
                  fontWeight: 800,
                  flexShrink: 0
                }}>
                  {currentUser.avatar || 'US'}
                </div>
                <div style={{ lineHeight: 1.2 }}>
                  <div style={{ fontSize: '0.78125rem', fontWeight: 700, color: 'var(--text-primary)', whiteSpace: 'nowrap' }}>
                    {currentUser.name}
                  </div>
                  <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', whiteSpace: 'nowrap' }}>
                    NP: <strong>{currentUser.npk}</strong> • {currentUser.unit?.split(' ')[1] || currentUser.unit}
                  </div>
                </div>
              </div>

              <button
                onClick={logoutUser}
                className="btn btn-outline btn-sm"
                title="Keluar dari akun"
                style={{ display: 'flex', alignItems: 'center', gap: '0.3rem', color: '#EF4444', borderColor: '#FECACA', padding: '0.35rem 0.6rem' }}
              >
                <LogOut size={14} />
                <span className="hide-mobile">Keluar</span>
              </button>
            </div>
          )}
        </div>

      </div>
    </header>
  );
};
