/** @type {import('tailwindcss').Config} */
module.exports = {
  theme: {
    extend: {
      colors: {
        brand: {
          navy: '#0A192F',
          navyLight: '#112240',
          blue: '#0052CC',
          blueHover: '#0747A6',
          blueLight: '#EFF6FF',
          violet: '#6C5CE7',
          violetLight: '#F5F3FF',
          magenta: '#E84393'
        },
        status: {
          success: '#047857',
          successBg: '#ECFDF5',
          warning: '#D97706',
          warningBg: '#FEF3C7',
          danger: '#DC2626',
          dangerBg: '#FEF2F2',
          info: '#1D4ED8',
          infoBg: '#EFF6FF'
        }
      },
      fontFamily: {
        heading: ['"Plus Jakarta Sans"', 'sans-serif'],
        body: ['Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace']
      },
      borderRadius: {
        card: '14px',
        modal: '16px'
      },
      boxShadow: {
        card: '0 1px 3px rgba(15, 23, 42, 0.06), 0 1px 2px rgba(15, 23, 42, 0.04)',
        cardHover: '0 10px 25px -5px rgba(15, 23, 42, 0.08), 0 8px 10px -6px rgba(15, 23, 42, 0.04)',
        glow: '0 0 24px rgba(0, 82, 204, 0.25)'
      }
    }
  }
};
