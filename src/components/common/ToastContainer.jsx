import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';

export const ToastContainer = () => {
  const { toasts, removeToast } = useApp();

  if (toasts.length === 0) return null;

  return (
    <div
      style={{
        position: 'fixed',
        bottom: '1.5rem',
        right: '1.5rem',
        zIndex: 9999,
        display: 'flex',
        flexDirection: 'column',
        gap: '0.75rem',
        maxWidth: '400px',
        pointerEvents: 'none'
      }}
    >
      {toasts.map((toast) => {
        let Icon = Info;
        let borderColor = 'var(--brand-blue)';
        let iconColor = '#0052CC';

        if (toast.type === 'success') {
          Icon = CheckCircle2;
          borderColor = 'var(--status-success)';
          iconColor = '#10B981';
        } else if (toast.type === 'danger' || toast.type === 'error') {
          Icon = AlertCircle;
          borderColor = 'var(--status-danger)';
          iconColor = '#EF4444';
        } else if (toast.type === 'warning') {
          Icon = AlertTriangle;
          borderColor = 'var(--status-warning)';
          iconColor = '#F59E0B';
        }

        return (
          <div
            key={toast.id}
            style={{
              pointerEvents: 'auto',
              background: '#FFFFFF',
              borderRadius: 'var(--radius-md)',
              boxShadow: 'var(--shadow-lg)',
              borderLeft: `4px solid ${borderColor}`,
              padding: '1rem',
              display: 'flex',
              alignItems: 'flex-start',
              gap: '0.75rem',
              animation: 'slideUp 0.3s cubic-bezier(0.16, 1, 0.3, 1)',
              borderTop: '1px solid var(--border-light)',
              borderRight: '1px solid var(--border-light)',
              borderBottom: '1px solid var(--border-light)'
            }}
          >
            <div style={{ color: iconColor, flexShrink: 0, marginTop: '2px' }}>
              <Icon size={20} />
            </div>
            <div style={{ flex: 1, minWidth: 0 }}>
              {toast.title && (
                <div style={{ fontWeight: 700, fontSize: '0.875rem', color: 'var(--text-primary)', marginBottom: '0.15rem' }}>
                  {toast.title}
                </div>
              )}
              <div style={{ fontSize: '0.8125rem', color: 'var(--text-secondary)', lineHeight: 1.4 }}>
                {toast.message}
              </div>
            </div>
            <button
              onClick={() => removeToast(toast.id)}
              style={{
                color: 'var(--text-muted)',
                padding: '0.15rem',
                flexShrink: 0,
                alignSelf: 'flex-start'
              }}
            >
              <X size={16} />
            </button>
          </div>
        );
      })}
    </div>
  );
};
