import React from 'react';
import { AppProvider, useApp } from './context/AppContext';
import { Navbar } from './components/layout/Navbar';
import { Sidebar } from './components/layout/Sidebar';
import { ToastContainer } from './components/common/ToastContainer';

// Page Imports (All 10 Modules + Submodule 2B + Auth)
import { PublicDashboard } from './views/public/PublicDashboard';
import { SubmitProposal } from './views/user/SubmitProposal';
import { MonitoringStatusSubmission } from './views/user/MonitoringStatusSubmission';
import { AdminRepository } from './views/admin/AdminRepository';
import { EvaluationWinners } from './views/admin/EvaluationWinners';
import { ComplianceSimilarity } from './views/admin/ComplianceSimilarity';
import { ImplementationReplication } from './views/admin/ImplementationReplication';
import { ReportsAnalytics } from './views/admin/ReportsAnalytics';
import { DocumentArchive } from './views/admin/DocumentArchive';
import { MasterDataSyncBackup } from './views/admin/MasterDataSyncBackup';
import { SettingsNineSections } from './views/admin/SettingsNineSections';

// Auth Pages (Login & Register for 5 Categories)
import { LoginPage } from './views/auth/LoginPage';
import { RegisterPage } from './views/auth/RegisterPage';

const MainLayout = () => {
  const { activePage, isSidebarOpen, setIsSidebarOpen, currentUser, currentRole } = useApp();

  const renderActivePage = () => {
    switch (activePage) {
      case 'login':
        return <LoginPage />;
      case 'register':
        return <RegisterPage />;
      case 'public-dashboard':
        return <PublicDashboard />;
      case 'submit-proposal':
        return <SubmitProposal />;
      case 'monitoring-status':
        return <MonitoringStatusSubmission />;
      case 'admin-repo':
        return <AdminRepository />;
      case 'evaluations':
        return <EvaluationWinners />;
      case 'compliance':
        if (currentRole === 'admin_psp') return <AdminRepository />;
        return <ComplianceSimilarity />;
      case 'implementation':
        return <ImplementationReplication />;
      case 'reports':
        return <ReportsAnalytics />;
      case 'archive':
        return <DocumentArchive />;
      case 'master-data':
        return <MasterDataSyncBackup />;
      case 'settings':
        return <SettingsNineSections />;
      default:
        return <PublicDashboard />;
    }
  };

  const isAuthPage = activePage === 'login' || activePage === 'register';
  const showSidebar = !isAuthPage && !!currentUser;

  return (
    <div className="app-container">
      {showSidebar && (
        <>
          <Sidebar />
          {isSidebarOpen && (
            <div
              className="sidebar-backdrop"
              onClick={() => setIsSidebarOpen(false)}
            />
          )}
        </>
      )}
      <div className="main-content" style={{ width: (!showSidebar) ? '100%' : undefined }}>
        <Navbar />
        <main style={{ flex: 1 }}>
          {renderActivePage()}
        </main>
        {/* Footer */}
        <footer style={{
          backgroundColor: '#FFFFFF',
          borderTop: '1px solid var(--border-light)',
          padding: '1.25rem 1.5rem',
          width: '100%',
          boxSizing: 'border-box',
          textAlign: 'center'
        }}>
          <div style={{
            maxWidth: '1440px',
            margin: '0 auto',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            textAlign: 'center',
            fontSize: '0.8125rem',
            color: 'var(--text-secondary)'
          }}>
            <div>
              Copyright © 2026 <strong>PERURI</strong>. Hak Cipta Dilindungi Undang-Undang.
            </div>
          </div>
        </footer>
      </div>
      <ToastContainer />
    </div>
  );
};


export default function App() {
  return (
    <AppProvider>
      <MainLayout />
    </AppProvider>
  );
}
