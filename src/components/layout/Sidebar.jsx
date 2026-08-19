import React from 'react';
import { useApp } from '../../context/AppContext';
import {
  Home,
  Send,
  Activity,
  Database,
  Award,
  ShieldCheck,
  GitBranch,
  BarChart3,
  Archive,
  FolderTree,
  Settings,
  HelpCircle,
  ChevronRight,
  User,
  Sliders,
  PanelLeftClose,
  PanelLeft,
  FileText,
  Grid,
  Calendar,
  Star
} from 'lucide-react';

export const Sidebar = () => {
  const { currentRole, currentUser, activePage, setActivePage, isSidebarOpen, toggleSidebar } = useApp();

  // Strict Menu Access Mapping for 5 Categories (PRD Revision)
  const menuItems = [
    {
      id: 'public-dashboard',
      label: 'Dashboard IAKA',
      sublabel: 'Katalog Inovasi Terbuka',
      icon: Home,
      roles: ['public', 'innovator', 'jury', 'reviewer', 'admin_psp', 'admin_it', 'admin', 'superadmin']
    },
    {
      id: 'submit-proposal',
      label: 'Submit Proposal',
      sublabel: 'Formulir Pengajuan Inovasi',
      icon: Send,
      roles: ['innovator', 'admin', 'superadmin']
    },
    {
      id: 'monitoring-status',
      label: 'Monitoring Status',
      sublabel: 'Pelacakan Status & Berkas',
      icon: Activity,
      roles: ['innovator', 'reviewer', 'admin', 'superadmin']
    },
    {
      id: 'admin-repo',
      label: 'Repository IAKA',
      sublabel: 'Kelola Arsip & Repositori',
      icon: Database,
      roles: ['reviewer', 'admin_psp', 'admin', 'superadmin']
    },
    {
      id: 'evaluations',
      label: 'Penilaian & Pemenang',
      sublabel: 'Skor Kriteria & Klasemen',
      icon: Award,
      roles: ['jury', 'admin', 'superadmin']
    },
    {
      id: 'compliance',
      label: 'Compliance & Similarity',
      sublabel: 'Pemeriksaan Orisinalitas',
      icon: ShieldCheck,
      roles: ['reviewer', 'admin', 'superadmin']
    },
    {
      id: 'implementation',
      label: 'Implementasi & Replikasi',
      sublabel: 'Monitoring Rollout Unit',
      icon: GitBranch,
      roles: ['admin_psp', 'admin', 'superadmin']
    },
    {
      id: 'reports',
      label: 'Laporan & Analisa',
      sublabel: 'Statistik & Analisa Tren',
      icon: BarChart3,
      roles: ['admin_psp', 'admin', 'superadmin']
    },
    {
      id: 'archive',
      label: 'Arsip Dokumen',
      sublabel: 'Penyimpanan Berkas',
      icon: Archive,
      roles: ['admin_psp', 'admin', 'superadmin']
    },
    {
      id: 'master-data',
      label: 'Master Data & Sync',
      sublabel: 'Sinkronisasi & Pemulihan',
      icon: FolderTree,
      roles: ['admin_it', 'superadmin']
    },
    {
      id: 'settings',
      label: 'Pengaturan',
      sublabel: 'Konfigurasi Sistem & Log',
      icon: Settings,
      roles: ['admin_it', 'superadmin']
    }
  ];

  // Public Guest Menu Items (As shown in screenshot)
  const publicMenuItems = [
    {
      id: 'public-dashboard',
      label: 'Beranda',
      icon: Home
    },
    {
      id: 'repositori-iaka',
      label: 'Repositori IAKA',
      icon: FileText
    },
    {
      id: 'kategori',
      label: 'Kategori',
      icon: Grid
    },
    {
      id: 'tahun',
      label: 'Tahun',
      icon: Calendar
    },
    {
      id: 'terpopuler',
      label: 'Proposal Favorit / Terpopuler',
      icon: Star
    },
    {
      id: 'faq',
      label: 'FAQ',
      icon: HelpCircle
    }
  ];

  // Filter menu items strictly by current active role
  const visibleItems = currentUser
    ? menuItems.filter(item => item.roles.includes(currentRole))
    : publicMenuItems;

  return (
    <aside className={`sidebar-container ${isSidebarOpen ? '' : 'collapsed'}`}>
      {/* Sidebar Header & Collapse Button */}
      <div style={{
        padding: '1.15rem 1.25rem 0.85rem',
        borderBottom: '1px solid rgba(255, 255, 255, 0.08)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between'
      }}>
        <div>
          <div style={{ fontSize: '0.75rem', fontWeight: 800, color: '#94A3B8', textTransform: 'uppercase', letterSpacing: '0.06em' }}>
            Menu Navigasi
          </div>
          <div style={{ fontSize: '0.78125rem', color: '#CBD5E1', marginTop: '0.2rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            <span style={{ width: '7px', height: '7px', borderRadius: '50%', backgroundColor: currentUser ? '#10B981' : '#38BDF8' }} />
            <span>
              {currentUser ? (
                <strong style={{ color: '#38BDF8' }}>{currentUser.roleLabel?.split(' ')[0] || currentRole.toUpperCase()}</strong>
              ) : (
                <span style={{ color: '#94A3B8' }}>Public Internal</span>
              )}
            </span>
          </div>
        </div>

        {/* Toggle / Tutup Drawer Button */}
        <button
          onClick={toggleSidebar}
          title="Tutup Menu"
          style={{
            color: '#94A3B8',
            padding: '0.35rem',
            borderRadius: 'var(--radius-xs)',
            backgroundColor: 'rgba(255, 255, 255, 0.05)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            transition: 'all 0.15s'
          }}
          onMouseEnter={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.15)'}
          onMouseLeave={(e) => e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.05)'}
        >
          <PanelLeftClose size={16} />
        </button>
      </div>

      {/* Navigation List */}
      <nav style={{ flex: 1, padding: '0.75rem', overflowY: 'auto' }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '0.35rem' }}>
          {visibleItems.map(item => {
            const isActive = activePage === item.id || (!currentUser && item.id === 'public-dashboard' && activePage === 'public-dashboard');
            const IconComponent = item.icon;

            return (
              <button
                key={item.id}
                onClick={() => {
                  if (item.id === 'repositori-iaka' || item.id === 'kategori' || item.id === 'tahun' || item.id === 'terpopuler' || item.id === 'faq') {
                    setActivePage('public-dashboard');
                  } else {
                    setActivePage(item.id);
                  }
                }}
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: '0.85rem',
                  padding: '0.75rem 0.95rem',
                  borderRadius: 'var(--radius-sm)',
                  backgroundColor: isActive ? 'rgba(0, 82, 204, 0.85)' : 'transparent',
                  color: isActive ? '#FFFFFF' : '#CBD5E1',
                  borderLeft: isActive ? '3px solid #38BDF8' : '3px solid transparent',
                  textAlign: 'left',
                  transition: 'all 0.15s ease',
                  position: 'relative',
                  width: '100%'
                }}
                onMouseEnter={(e) => {
                  if (!isActive) e.currentTarget.style.backgroundColor = 'rgba(255, 255, 255, 0.06)';
                }}
                onMouseLeave={(e) => {
                  if (!isActive) e.currentTarget.style.backgroundColor = 'transparent';
                }}
              >
                <div style={{
                  color: isActive ? '#38BDF8' : '#94A3B8',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0
                }}>
                  <IconComponent size={18} />
                </div>

                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{
                    fontSize: '0.84375rem',
                    fontWeight: isActive ? 700 : 500,
                    whiteSpace: 'nowrap',
                    overflow: 'hidden',
                    textOverflow: 'ellipsis',
                    color: isActive ? '#FFFFFF' : '#E2E8F0'
                  }}>
                    {item.label}
                  </div>
                  {item.sublabel && (
                    <div style={{ fontSize: '0.7rem', color: isActive ? '#BAE6FD' : '#64748B' }}>
                      {item.sublabel}
                    </div>
                  )}
                </div>

                {isActive && <ChevronRight size={14} color="#38BDF8" />}
              </button>
            );
          })}
        </div>

        {/* Bottom Banner Card inside sidebar (Public View) */}
        {!currentUser && (
          <div style={{
            margin: '1.5rem 0.25rem 0.5rem',
            backgroundColor: '#0F2744',
            borderRadius: 'var(--radius-md)',
            padding: '1.25rem 1rem',
            border: '1px solid rgba(56, 189, 248, 0.2)',
            textAlign: 'center',
            color: '#FFFFFF'
          }}>
            <div style={{
              width: '42px',
              height: '42px',
              borderRadius: '50%',
              backgroundColor: '#0052CC',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              margin: '0 auto 0.75rem',
              color: '#FFFFFF'
            }}>
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 19a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5l2 3h9a2 2 0 0 1 2 2z"></path>
                <line x1="12" y1="11" x2="12" y2="17"></line>
                <line x1="9" y1="14" x2="15" y2="14"></line>
              </svg>
            </div>
            <div style={{ fontSize: '0.78125rem', fontWeight: 700, lineHeight: 1.35, marginBottom: '0.35rem', color: '#FFFFFF' }}>
              Konten dapat diunduh oleh seluruh insan PERURI.
            </div>
            <div style={{ fontSize: '0.7rem', color: '#94A3B8', lineHeight: 1.4 }}>
              Repositori untuk knowledge sharing & replikasi inovasi.
            </div>
          </div>
        )}
      </nav>

      {/* Sidebar Footer info */}
      <div style={{
        padding: '1rem 1.25rem',
        borderTop: '1px solid rgba(255, 255, 255, 0.08)',
        backgroundColor: '#071324'
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: '#94A3B8', fontSize: '0.75rem' }}>
          <HelpCircle size={14} />
          <span>Bantuan & SOP IAKA</span>
        </div>
        <div style={{ fontSize: '0.6875rem', color: '#475569', marginTop: '0.25rem' }}>
          PERURI Innovation Repository 2026
        </div>
      </div>
    </aside>
  );
};
