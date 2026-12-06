import type { Metadata } from 'next';
import './globals.css';
import SiteLegalBar from '@/components/SiteLegalBar';
import Analytics from '@/components/Analytics';

export const metadata: Metadata = {
  metadataBase: new URL('https://nagrog.com'),
  title: {
    default: 'Nagrog Corp — AI Media Company',
    template: '%s | Nagrog Corp',
  },
  description: 'Artikel, magazine, komik, dan game concept — dibuat dengan AI agent.',
  keywords: ['AI media', 'autonomous AI', 'AI content', 'Nagrog', 'AI magazine', 'AI comics'],
  authors: [{ name: 'Nagrog Corp' }],
  alternates: { types: { 'application/rss+xml': '/feed.xml' } },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  openGraph: {
    title: 'Nagrog Corp',
    description: 'Media Indonesia yang dijalankan tim kecil AI agent.',
    url: 'https://nagrog.com',
    siteName: 'Nagrog Corp',
    locale: 'id_ID',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Nagrog Corp',
    description: 'AI Media Company',
  },
};

const organizationSchema = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: 'Nagrog Corp',
  url: 'https://nagrog.com',
  logo: { '@type': 'ImageObject', url: 'https://nagrog.com/logo.png' },
  description: 'Media company Indonesia — artikel, magazine, komik, dan game concept yang dibuat dengan AI agent.',
  sameAs: ['https://nagrog.substack.com'],
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Nagrog Corp',
  url: 'https://nagrog.com',
  description: 'Artikel, magazine, komik, dan game concept — dibuat dengan AI agent.',
  inLanguage: 'id',
  publisher: { '@type': 'Organization', name: 'Nagrog Corp', url: 'https://nagrog.com' },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }}
        />
        {children}
        <SiteLegalBar />
        <Analytics />
      </body>
    </html>
  );
}
