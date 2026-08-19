import '../index.css';

export const metadata = {
  title: 'IAKA HUB 360° — Repositori Inovasi & Kaizen PERURI',
  description: 'Pusat pengetahuan terpadu seluruh proposal inovasi, karya kaizen, pemenang kompetisi, dan inovasi terimplementasi di lingkungan Perum Percetakan Uang Republik Indonesia.',
  icons: {
    icon: '/logo-peruri.png',
  },
};

export const viewport = {
  width: 'device-width',
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=Plus+Jakarta+Sans:wght@500;600;700;800&family=JetBrains+Mono:wght@400;500;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        {children}
      </body>
    </html>
  );
}
