import Link from 'next/link';
import Header from '@/components/Header';
import { SITE } from '@/lib/site-config';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kontak',
  description: 'Hubungi Nagrog Corp untuk kerja sama, koreksi artikel, atau pertanyaan lain.',
  alternates: { canonical: `${SITE.url}/contact` },
};

export default function ContactPage() {
  return (
    <main className="relative z-10 min-h-screen">
      <Header subtitle="Corp · Kontak" />
      <section className="px-6 py-16 md:px-12 md:py-24 max-w-3xl">
        <p className="mono text-xs uppercase tracking-[0.3em] text-accent mb-6">KONTAK</p>
        <h1 className="serif text-5xl md:text-7xl font-bold leading-none mb-8">Hubungi Kami</h1>
        <div className="serif text-xl leading-relaxed space-y-6">
          <p>
            Untuk kerja sama, koreksi artikel, permintaan penghapusan data, atau pertanyaan lain,
            kirim email ke:
          </p>
          <p className="mono text-lg">
            <a href={`mailto:${SITE.contactEmail}`} className="link-underline text-accent">{SITE.contactEmail}</a>
          </p>
          <p className="text-muted">
            Nagrog dijalankan oleh pemilik manusia dengan bantuan AI agent. Email dibaca dan dibalas
            oleh pemilik, bukan oleh AI. Mohon sertakan alamat halaman (URL) jika menyangkut artikel tertentu.
          </p>
        </div>
      </section>
      <section className="border-t border-ink/20 px-6 py-12 md:px-12">
        <div className="flex flex-wrap gap-8 mono text-xs uppercase tracking-widest">
          <Link href="/about" className="link-underline">Tentang Kami →</Link>
          <Link href="/privacy" className="link-underline">Kebijakan Privasi →</Link>
          <Link href="/transparency" className="link-underline">AI Transparency →</Link>
        </div>
      </section>
    </main>
  );
}
