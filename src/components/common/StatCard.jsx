import React from 'react';

export const StatCard = ({ title, value, subtitle, icon: Icon, color = 'blue', trend = null, onClick = null }) => {
  const colorMap = {
    blue: {
      bg: 'rgba(0, 82, 204, 0.08)',
      icon: '#0052CC',
      border: 'rgba(0, 82, 204, 0.2)'
    },
    violet: {
      bg: 'rgba(108, 92, 231, 0.08)',
      icon: '#6C5CE7',
      border: 'rgba(108, 92, 231, 0.2)'
    },
    emerald: {
      bg: 'rgba(16, 185, 129, 0.08)',
      icon: '#10B981',
      border: 'rgba(16, 185, 129, 0.2)'
    },
    amber: {
      bg: 'rgba(245, 158, 11, 0.08)',
      icon: '#F59E0B',
      border: 'rgba(245, 158, 11, 0.2)'
    },
    rose: {
      bg: 'rgba(239, 68, 68, 0.08)',
      icon: '#EF4444',
      border: 'rgba(239, 68, 68, 0.2)'
    },
    magenta: {
      bg: 'rgba(232, 67, 147, 0.08)',
      icon: '#E84393',
      border: 'rgba(232, 67, 147, 0.2)'
    }
  };

  const selectedTheme = colorMap[color] || colorMap.blue;

  return (
    <div 
      className={`card card-hover-lift ${onClick ? 'cursor-pointer' : ''}`}
      onClick={onClick}
      style={{
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'space-between',
        position: 'relative',
        overflow: 'hidden'
      }}
    >
      <div>
        <span style={{ fontSize: '0.8125rem', fontWeight: 600, color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '0.04em' }}>
          {title}
        </span>
        <div style={{ fontSize: '1.875rem', fontWeight: 800, color: 'var(--text-primary)', marginTop: '0.35rem', fontFamily: 'var(--font-heading)', letterSpacing: '-0.02em' }}>
          {value}
        </div>
        {subtitle && (
          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)', marginTop: '0.35rem', display: 'flex', alignItems: 'center', gap: '0.35rem' }}>
            {trend && (
              <span style={{ color: trend.positive ? '#10B981' : '#EF4444', fontWeight: 700 }}>
                {trend.positive ? '↑' : '↓'} {trend.text}
              </span>
            )}
            <span>{subtitle}</span>
          </div>
        )}
      </div>

      <div
        style={{
          width: '48px',
          height: '48px',
          borderRadius: 'var(--radius-md)',
          backgroundColor: selectedTheme.bg,
          border: `1px solid ${selectedTheme.border}`,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          color: selectedTheme.icon,
          flexShrink: 0
        }}
      >
        {Icon && <Icon size={24} />}
      </div>
    </div>
  );
};
