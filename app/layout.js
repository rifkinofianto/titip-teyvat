import '@fontsource-variable/inter';
import './globals.css';
import { site } from '@/lib/site';

export const metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: `${site.name} | Joki & Rawat Akun Genshin Impact`,
    template: `%s | ${site.name}`,
  },
  description: site.description,
  keywords: ['joki genshin impact', 'rawat akun genshin', 'joki spiral abyss', 'joki daily commission', 'titip teyvat'],
  openGraph: {
    title: `${site.name} | Joki & Rawat Akun Genshin Impact`,
    description: site.description,
    url: '/',
    siteName: site.name,
    locale: 'id_ID',
    type: 'website',
    images: [{ url: '/images/og-banner.png', width: 1110, height: 340, alt: site.name }],
  },
  twitter: {
    card: 'summary_large_image',
    title: `${site.name} | Joki & Rawat Akun Genshin Impact`,
    description: site.description,
    images: ['/images/og-banner.png'],
  },
};

export const viewport = {
  themeColor: '#3b3fb5',
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}
