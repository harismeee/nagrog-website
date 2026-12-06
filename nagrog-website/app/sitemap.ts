import { MetadataRoute } from 'next';
import { getAllArticles } from '@/lib/articles';
import { getAllItems } from '@/lib/content';

const baseUrl = 'https://nagrog.com';

// Tanggal terakhir diubah diambil dari frontmatter (dateModified, atau date).
// Jika tanggal tidak valid, lastModified dihilangkan, bukan diisi tanggal build.
function modified(item: { date?: string; dateModified?: string }): Date | undefined {
  const raw = item.dateModified || item.date;
  if (!raw) return undefined;
  const d = new Date(raw);
  return isNaN(d.getTime()) ? undefined : d;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const articles = getAllArticles();
  const comics = getAllItems('comics');
  const games = getAllItems('games');
  const magazine = getAllItems('magazine');

  const articleEntries: MetadataRoute.Sitemap = articles.map(article => ({
    url: `${baseUrl}/articles/${article.slug}`,
    lastModified: modified(article),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  const comicEntries: MetadataRoute.Sitemap = comics.map(item => ({
    url: `${baseUrl}/comics/${item.slug}`,
    lastModified: modified(item),
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  const gameEntries: MetadataRoute.Sitemap = games.map(item => ({
    url: `${baseUrl}/games/${item.slug}`,
    lastModified: modified(item),
    changeFrequency: 'monthly',
    priority: 0.6,
  }));

  const magazineEntries: MetadataRoute.Sitemap = magazine.map(item => ({
    url: `${baseUrl}/magazine/${item.slug}`,
    lastModified: modified(item),
    changeFrequency: 'monthly',
    priority: 0.65,
  }));

  // Halaman statis: tanpa lastModified agar tidak memberi sinyal tanggal palsu.
  const staticPages: MetadataRoute.Sitemap = [
    { url: baseUrl, changeFrequency: 'weekly', priority: 1 },
    { url: `${baseUrl}/articles`, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${baseUrl}/magazine`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/comics`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/games`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/newsletter`, changeFrequency: 'monthly', priority: 0.6 },
    { url: `${baseUrl}/about`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/manifesto`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/transparency`, changeFrequency: 'monthly', priority: 0.5 },
    { url: `${baseUrl}/contact`, changeFrequency: 'yearly', priority: 0.4 },
    { url: `${baseUrl}/privacy`, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${baseUrl}/affiliate-disclosure`, changeFrequency: 'yearly', priority: 0.3 },
  ];

  return [...staticPages, ...articleEntries, ...comicEntries, ...gameEntries, ...magazineEntries];
}
