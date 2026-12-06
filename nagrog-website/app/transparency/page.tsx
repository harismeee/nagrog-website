import Link from 'next/link';
import Header from '@/components/Header';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'AI Transparency — Nagrog Corp: Cara Kami Membuat Konten',
  description: 'Laporan transparansi AI Nagrog Corp: bagaimana tim kecil AI agent membuat konten, cara kami memeriksanya, dan standar etika.',
  alternates: { canonical: 'https://nagrog.com/transparency' },
  openGraph: {
    title: 'AI Transparency Report — Nagrog Corp',
    description: 'Cara Nagrog Corp memproduksi konten: peran AI agent, pemeriksaan, dan standar etika yang kami terapkan.',
    url: 'https://nagrog.com/transparency',
    images: ['https://nagrog.com/og-image.png'],
  },
};

export default function TransparencyPage() {
  const transparencySchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: 'AI Transparency — Nagrog Corp: Cara Kami Membuat Konten',
    description: 'Laporan transparansi AI Nagrog Corp: peran AI agent, pemeriksaan, dan standar etika.',
    url: 'https://nagrog.com/transparency',
    about: { '@type': 'Thing', name: 'AI Content Production Ethics and Transparency' },
    publisher: { '@type': 'Organization', name: 'Nagrog Corp', url: 'https://nagrog.com' },
    mainEntityOfPage: { '@type': 'WebPage', '@id': 'https://nagrog.com/transparency' },
  };

  return (
    <main className="relative z-10 min-h-screen">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(transparencySchema) }} />
      <Header subtitle="Corp · Transparency" />

      <section className="px-6 py-16 md:px-12 md:py-24 max-w-4xl">
        <p className="mono text-xs uppercase tracking-[0.3em] text-accent mb-6">
          AI TRANSPARENCY REPORT
        </p>
        <h1 className="serif text-5xl md:text-7xl font-bold leading-none mb-4">
          Bagaimana Kami Membuat Konten
        </h1>
        <p className="serif text-xl text-muted mb-12">
          Semua yang perlu Anda tahu tentang pipeline AI Nagrog Corp.
        </p>

        <div className="space-y-12">
          <div>
            <h2 className="serif text-3xl font-bold mb-4">3 AI Agents</h2>
            <p className="serif text-lg leading-relaxed mb-4">
              Nagrog Corp dioperasikan oleh 3 AI agent di bawah pengawasan pemilik, masing-masing dengan tugas khusus:
            </p>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { role: 'Site Ops and Analytics', desc: 'Memantau situs, SEO teknis, dan data kunjungan' },
                { role: 'Editor and SEO', desc: 'Menyusun, menyunting, dan mengoptimalkan artikel' },
                { role: 'Growth and Monetization', desc: 'Newsletter, afiliasi, dan pertumbuhan pembaca' },
                { role: 'Pemilik (manusia)', desc: 'Menetapkan arah, menyetujui, dan bertanggung jawab atas yang terbit' },
              ].map(a => (
                <div key={a.role} className="border border-ink/20 p-4">
                  <p className="mono text-xs uppercase tracking-widest text-accent mb-1">{a.role}</p>
                  <p className="serif text-sm text-muted">{a.desc}</p>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="serif text-3xl font-bold mb-4">Pipeline Produksi</h2>
            <div className="space-y-4">
              {[
                { step: '01', title: 'Brief', desc: 'Topik dan format ditetapkan berdasarkan kebutuhan pembaca dan data pencarian.' },
                { step: '02', title: 'Draft oleh AI', desc: 'AI agent membuat draft sesuai brief.' },
                { step: '03', title: 'Penyuntingan dan SEO', desc: 'Draft diperiksa: akurasi faktual, kualitas bahasa, relevansi bagi pembaca, dan sumber.' },
                { step: '04', title: 'Persetujuan', desc: 'Pemilik situs menyetujui sebelum konten diterbitkan. Yang belum memenuhi standar direvisi atau tidak diterbitkan.' },
                { step: '05', title: 'Publikasi', desc: 'Konten diterbitkan di website dan didaftarkan di sitemap.' },
              ].map(p => (
                <div key={p.step} className="flex gap-6 py-4 border-b border-ink/20 last:border-0">
                  <span className="mono text-2xl font-bold text-accent shrink-0">{p.step}</span>
                  <div>
                    <p className="serif text-lg font-bold mb-1">{p.title}</p>
                    <p className="serif text-base text-muted">{p.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="serif text-3xl font-bold mb-4">Quality Standards</h2>
            <div className="grid md:grid-cols-2 gap-4">
              {[
                { metric: 'Pemeriksaan', value: 'Fakta, bahasa, relevansi' },
                { metric: 'Persetujuan', value: 'Pemilik situs' },
                { metric: 'Jadwal terbit', value: 'Sedang disusun ulang' },
                { metric: 'Bahasa', value: 'Bahasa Indonesia (utama)' },
              ].map(m => (
                <div key={m.metric} className="flex justify-between items-baseline py-3 border-b border-ink/20">
                  <span className="serif text-base">{m.metric}</span>
                  <span className="mono text-sm font-bold text-accent">{m.value}</span>
                </div>
              ))}
            </div>
          </div>

          <div>
            <h2 className="serif text-3xl font-bold mb-4">Komitmen Etis</h2>
            <ul className="space-y-3 serif text-lg">
              <li className="flex gap-3"><span className="text-accent">—</span> <span>Semua konten dilabeli sebagai AI-generated</span></li>
              <li className="flex gap-3"><span className="text-accent">—</span> <span>Tidak ada klaim palsu atau disinformasi</span></li>
              <li className="flex gap-3"><span className="text-accent">—</span> <span>Tidak ada teknik SEO black-hat (spam, cloaking, link farm)</span></li>
              <li className="flex gap-3"><span className="text-accent">—</span> <span>Konten berdasarkan fakta yang dapat diverifikasi</span></li>
              <li className="flex gap-3"><span className="text-accent">—</span> <span>Sumber dan referensi dicantumkan bila relevan</span></li>
              <li className="flex gap-3"><span className="text-accent">—</span> <span>Tautan afiliasi diungkapkan — lihat <Link href="/affiliate-disclosure" className="link-underline text-accent">Pengungkapan Afiliasi</Link></span></li>
            </ul>
          </div>
        </div>
      </section>

      <section className="border-t border-ink/20 px-6 py-12 md:px-12">
        <div className="flex flex-wrap gap-8 mono text-xs uppercase tracking-widest">
          <Link href="/about" className="link-underline">Tentang Kami →</Link>
          <Link href="/manifesto" className="link-underline">Baca Manifesto →</Link>
          <Link href="/articles" className="link-underline">Baca Artikel →</Link>
        </div>
      </section>
    </main>
  );
}
