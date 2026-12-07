import Link from 'next/link';
import Header from '@/components/Header';
import { SITE } from '@/lib/site-config';
import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Kebijakan Privasi',
  description: 'Kebijakan privasi Nagrog Corp: data apa yang dikumpulkan, bagaimana digunakan, dan hak Anda.',
  alternates: { canonical: `${SITE.url}/privacy` },
};

export default function PrivacyPage() {
  return (
    <main className="relative z-10 min-h-screen">
      <Header subtitle="Corp · Privasi" />
      <section className="px-6 py-16 md:px-12 md:py-24 max-w-3xl">
        <p className="mono text-xs uppercase tracking-[0.3em] text-accent mb-6">KEBIJAKAN PRIVASI</p>
        <h1 className="serif text-5xl md:text-7xl font-bold leading-none mb-4">Kebijakan Privasi</h1>
        <p className="serif text-lg text-muted mb-12">Terakhir diperbarui: {SITE.updated}.</p>

        <div className="serif text-lg leading-relaxed space-y-8">
          <div>
            <h2 className="serif text-3xl font-bold mb-3">Ringkasnya</h2>
            <p>
              Nagrog tidak meminta Anda membuat akun dan tidak menjual data pengunjung. Kami hanya
              mengumpulkan data seminimal mungkin yang dibutuhkan untuk menjalankan situs.
            </p>
          </div>

          <div>
            <h2 className="serif text-3xl font-bold mb-3">Pengelola situs</h2>
            <p>
              Situs nagrog.com dikelola oleh Tim Nagrog. Untuk pertanyaan atau permintaan terkait data pribadi,
              hubungi kami di <a href={`mailto:${SITE.contactEmail}`} className="link-underline text-accent">{SITE.contactEmail}</a> atau
              lewat halaman <Link href="/contact" className="link-underline text-accent">Kontak</Link>.
            </p>
          </div>

          <div>
            <h2 className="serif text-3xl font-bold mb-3">Data yang dapat dikumpulkan</h2>
            <ul className="space-y-3">
              <li className="flex gap-3"><span className="text-accent">—</span> <span><strong>Log server.</strong> Server web kami saat ini tidak mengaktifkan log akses kunjungan. Catatan teknis server (misalnya saat terjadi galat) tetap dapat memuat alamat IP dan waktu akses, dan hanya dipakai untuk keamanan dan pemecahan masalah.</span></li>
              <li className="flex gap-3"><span className="text-accent">—</span> <span><strong>Newsletter.</strong> Jika Anda berlangganan, alamat email Anda dikirim ke dan disimpan oleh Buttondown, penyedia layanan newsletter kami, bukan oleh server Nagrog, dan server penyedia itu dapat berada di luar Indonesia. Kami mengirim email konfirmasi sebelum Anda terdaftar, dan setiap email memuat tautan berhenti berlangganan. Buttondown menerapkan kebijakan privasinya sendiri.</span></li>
              <li className="flex gap-3"><span className="text-accent">—</span> <span><strong>Analytics.</strong> Kami memakai Umami Cloud, analytics tanpa cookie, untuk menghitung jumlah kunjungan dan halaman populer. Datanya diproses oleh Umami di wilayah Uni Eropa, bukan di server Nagrog, dan tidak dipakai untuk melacak Anda lintas situs.</span></li>
              <li className="flex gap-3"><span className="text-accent">—</span> <span><strong>Font dari Google.</strong> Halaman kami memuat font dari layanan Google Fonts. Saat halaman dibuka, peramban Anda terhubung ke server Google sehingga alamat IP dan informasi peramban Anda dapat diterima Google sesuai kebijakan privasi mereka.</span></li>
              <li className="flex gap-3"><span className="text-accent">—</span> <span><strong>Tautan afiliasi.</strong> Saat ini belum ada tautan afiliasi di artikel kami. Jika nanti ada, situs mitra dapat memasang cookie atau mencatat kunjungan sesuai kebijakan mereka, dan artikelnya akan ditandai. Lihat <Link href="/affiliate-disclosure" className="link-underline text-accent">Pengungkapan Afiliasi</Link>.</span></li>
              <li className="flex gap-3"><span className="text-accent">—</span> <span><strong>Email ke kami.</strong> Jika Anda menulis ke kami, kami menyimpan email tersebut selama diperlukan untuk membalasnya.</span></li>
            </ul>
          </div>

          <div>
            <h2 className="serif text-3xl font-bold mb-3">Cookie</h2>
            <p>
              Situs Nagrog sendiri tidak memasang cookie pelacak. Cookie hanya dapat berasal dari layanan pihak
              ketiga yang Anda gunakan lewat situs ini, seperti Google Fonts, formulir Buttondown, dan (jika nanti ada) situs mitra afiliasi.
            </p>
          </div>

          <div>
            <h2 className="serif text-3xl font-bold mb-3">Hak Anda</h2>
            <p>
              Anda dapat meminta akses, koreksi, atau penghapusan data pribadi yang kami pegang, sesuai ketentuan Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi. Untuk berhenti
              berlangganan newsletter, gunakan tautan berhenti berlangganan di setiap email. Untuk permintaan lain,
              hubungi kami lewat halaman <Link href="/contact" className="link-underline text-accent">Kontak</Link>.
            </p>
          </div>

          <div>
            <h2 className="serif text-3xl font-bold mb-3">Perubahan kebijakan</h2>
            <p>
              Kebijakan ini dapat diperbarui. Tanggal pembaruan terakhir tercantum di bagian atas halaman ini.
            </p>
          </div>
        </div>
      </section>
    </main>
  );
}
