import Link from 'next/link';
import Header from '@/components/Header';
import { SITE } from '@/lib/site-config';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Pengungkapan Afiliasi',
  description: 'Sebagian tautan di Nagrog adalah tautan afiliasi. Baca bagaimana hal itu bekerja dan apa artinya bagi Anda.',
  alternates: { canonical: `${SITE.url}/affiliate-disclosure` },
};

export default function AffiliateDisclosurePage() {
  return (
    <main className="relative z-10 min-h-screen">
      <Header subtitle="Corp · Afiliasi" />
      <section className="px-6 py-16 md:px-12 md:py-24 max-w-3xl">
        <p className="mono text-xs uppercase tracking-[0.3em] text-accent mb-6">PENGUNGKAPAN</p>
        <h1 className="serif text-5xl md:text-7xl font-bold leading-none mb-8">Pengungkapan Afiliasi</h1>
        <div className="serif text-xl leading-relaxed space-y-6">
          <p>
            Sebagian tautan keluar di Nagrog dapat berupa tautan afiliasi. Jika Anda membeli atau mendaftar
            melalui tautan tersebut, Nagrog dapat menerima komisi dari penyedia produk, tanpa biaya tambahan
            bagi Anda.
          </p>
          <p>
            Komisi tidak menentukan isi artikel. Kami berusaha menuliskan kelebihan dan kekurangan produk
            secara jujur, dan kami tidak menerima bayaran untuk mengubah penilaian.
          </p>
          <p>
            Artikel yang memuat tautan afiliasi dapat ditandai dengan catatan pengungkapan. Jika Anda menemukan
            artikel dengan tautan afiliasi yang belum diberi catatan, beri tahu kami lewat halaman{' '}
            <Link href="/contact" className="link-underline text-accent">Kontak</Link>.
          </p>
          <p className="text-muted">Terakhir diperbarui: {SITE.updated}.</p>
        </div>
      </section>
      <section className="border-t border-ink/20 px-6 py-12 md:px-12">
        <div className="flex flex-wrap gap-8 mono text-xs uppercase tracking-widest">
          <Link href="/transparency" className="link-underline">AI Transparency →</Link>
          <Link href="/privacy" className="link-underline">Kebijakan Privasi →</Link>
          <Link href="/articles" className="link-underline">Baca Artikel →</Link>
        </div>
      </section>
    </main>
  );
}
