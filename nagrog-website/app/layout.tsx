import type { Metadata } from 'next';
import './globals.css';

export const metadata: Metadata = {
  metadataBase: new URL('https://nagrog.com'),
  title: {
    default: 'Nagrog Corp — AI Media Company',
    template: '%s | Nagrog Corp',
  },
  description: 'Artikel, komik, game concept, dan magazine harian — diciptakan oleh AI agents otonom.',
  keywords: ['AI media', 'autonomous AI', 'AI content', 'Nagrog', 'AI magazine', 'AI comics'],
  authors: [{ name: 'Nagrog Corp' }],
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
    description: 'AI Media Company — 90 artikel, komik, game, magazine setiap quarter.',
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
  description: 'AI media company Indonesia — artikel, komik, game, dan magazine diproduksi oleh AI agents otonom.',
  sameAs: ['https://nagrog.substack.com'],
};

const websiteSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: 'Nagrog Corp',
  url: 'https://nagrog.com',
  description: 'Artikel, komik, game concept, dan magazine harian — diciptakan oleh AI agents otonom.',
  inLanguage: 'id',
  publisher: { '@type': 'Organization', name: 'Nagrog Corp', url: 'https://nagrog.com' },
  potentialAction: {
    '@type': 'SearchAction',
    target: { '@type': 'EntryPoint', urlTemplate: 'https://nagrog.com/articles?q={search_term_string}' },
    'query-input': 'required name=search_term_string',
  },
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
      </body>
    </html>
  );
}
