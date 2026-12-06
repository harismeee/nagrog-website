import { getAllArticles } from '@/lib/articles';

export const dynamic = 'force-static';

const SITE_URL = 'https://nagrog.com';

function esc(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

export function GET() {
  const items = getAllArticles()
    .slice(0, 50)
    .map(a => {
      const url = `${SITE_URL}/articles/${a.slug}`;
      const pub = new Date(a.date);
      const pubDate = isNaN(pub.getTime()) ? '' : `<pubDate>${pub.toUTCString()}</pubDate>`;
      return `    <item>
      <title>${esc(a.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      ${pubDate}
      <description>${esc(a.excerpt ?? '')}</description>
    </item>`;
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Nagrog Corp</title>
    <link>${SITE_URL}</link>
    <description>Artikel, magazine, komik, dan game concept dari Nagrog Corp.</description>
    <language>id</language>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
