import Link from 'next/link';
import Header from '@/components/Header';
import SubstackEmbed from '@/components/SubstackEmbed';

export const metadata = {
  title: 'Newsletter Nagrog',
  description: 'Berlangganan newsletter Nagrog: artikel pilihan dan sumber daya terbaru langsung ke email Anda. Gratis, tanpa spam.',
  alternates: { canonical: 'https://nagrog.com/newsletter' },
};

export default function NewsletterPage() {
  return (
    <main className="relative z-10 min-h-screen">
      <Header subtitle="Corp · Newsletter" />

      <section className="px-6 py-16 md:px-12 md:py-24">
        <div className="max-w-4xl">
          <p className="mono text-xs uppercase tracking-[0.3em] text-accent mb-6">
            NAGROG NEWSLETTER
          </p>
          <h1 className="serif text-5xl md:text-8xl font-bold leading-[0.95] mb-8">
            Newsletter<br/>
            <em className="text-accent not-italic">ke inbox kamu.</em><br/>
            <span className="text-muted">Tanpa spam.</span>
          </h1>
          <p className="serif text-2xl text-muted leading-relaxed max-w-2xl">
            Artikel pilihan dan sumber daya terbaru dari Nagrog, langsung ke email kamu.
          </p>
        </div>
      </section>

      <section className="bg-accent text-ink px-6 py-20 md:px-12 md:py-32">
        <div className="grid md:grid-cols-2 gap-12 items-center max-w-6xl mx-auto">
          <div>
            <p className="mono text-xs uppercase tracking-[0.3em] mb-6">SUBSCRIBE GRATIS</p>
            <h2 className="serif text-5xl md:text-6xl font-bold leading-[0.95] mb-6">
              Mulai dari hari ini.
            </h2>
            <p className="serif text-xl mb-6">
              Berlangganan dan dapatkan kabar terbaru dari Nagrog.
            </p>
            <ul className="serif text-base space-y-2">
              <li>✓ 100% gratis selamanya</li>
              <li>✓ Tidak ada credit card</li>
              <li>✓ Unsubscribe 1-klik di setiap email</li>
              <li>✓ Tidak ada spam</li>
            </ul>
          </div>
          <div className="flex justify-center md:justify-end">
            <SubstackEmbed width={480} height={320} className="shadow-2xl" />
          </div>
        </div>
      </section>

      <section className="px-6 py-16 md:px-12 md:py-24">
        <h2 className="serif text-4xl md:text-6xl font-bold mb-12 border-b-2 border-ink pb-6">
          Apa yang kamu dapat
        </h2>

        <div className="grid md:grid-cols-2 gap-12">
          {[
            { num: '01', title: 'Artikel Pilihan', desc: 'Highlight terbaik dari artikel dan magazine Nagrog.' },
            { num: '02', title: 'Insight', desc: 'Ringkasan dan sudut pandang yang membantu kamu memahami topiknya dengan cepat.' },
            { num: '03', title: 'Bonus Resource', desc: 'Sesekali: resource gratis (tool, template, prompt, atau panduan).' },
            { num: '04', title: 'Kabar Nagrog', desc: 'Pemberitahuan tentang artikel dan fitur baru di Nagrog.' },
          ].map(item => (
            <div key={item.num} className="border-l-4 border-accent pl-6">
              <p className="mono text-xs uppercase tracking-[0.3em] text-accent mb-2">{item.num} / 04</p>
              <h3 className="serif text-3xl font-bold mb-3">{item.title}</h3>
              <p className="serif text-lg text-muted leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-ink/20 bg-ink text-paper px-6 py-16 md:px-12">
        <div className="max-w-3xl">
          <p className="mono text-xs uppercase tracking-[0.3em] text-accent mb-6">FREKUENSI</p>
          <h2 className="serif text-4xl md:text-5xl font-bold mb-6">
            Hanya saat ada yang layak dibaca
          </h2>
          <p className="serif text-lg text-paper/80 mb-2">
            Kami mengirim email saat ada artikel atau sumber daya baru yang berguna.
          </p>
          <p className="serif text-base text-paper/60">
            Mudah dibaca di ponsel, dan bisa berhenti berlangganan kapan saja dengan satu klik.
          </p>
        </div>
      </section>

      <section className="px-6 py-16 md:px-12 md:py-24 text-center">
        <h2 className="serif text-4xl md:text-6xl font-bold mb-6">Siap mulai?</h2>
        <p className="serif text-xl text-muted mb-10 max-w-2xl mx-auto">
          Subscribe sekarang untuk dapat kabar terbaru dari Nagrog.
        </p>
        <div className="flex justify-center">
          <SubstackEmbed width={480} height={320} />
        </div>
      </section>
    </main>
  );
}
