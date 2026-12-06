import Link from 'next/link';

export default function SiteLegalBar() {
  return (
    <nav
      aria-label="Informasi situs"
      className="relative z-10 border-t border-ink/20 px-6 py-4 md:px-12 flex flex-wrap gap-x-6 gap-y-2 mono text-[10px] uppercase tracking-widest text-muted"
    >
      <Link href="/about" className="link-underline">Tentang</Link>
      <Link href="/contact" className="link-underline">Kontak</Link>
      <Link href="/privacy" className="link-underline">Kebijakan Privasi</Link>
      <Link href="/affiliate-disclosure" className="link-underline">Pengungkapan Afiliasi</Link>
      <a href="/feed.xml" className="link-underline">RSS</a>
    </nav>
  );
}
