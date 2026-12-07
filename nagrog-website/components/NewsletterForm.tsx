import { NEWSLETTER } from '@/lib/site-config';

// Formulir pendaftaran newsletter (Buttondown). HTML biasa, tanpa skrip pihak ketiga.
// Alamat email dikirim langsung ke Buttondown saat formulir dikirim.
export default function NewsletterForm({ className = '' }: { className?: string }) {
  const username = NEWSLETTER.buttondownUsername.trim();

  if (!username) {
    return (
      <p className={`serif text-lg ${className}`}>
        Pendaftaran newsletter segera dibuka.
      </p>
    );
  }

  return (
    <form
      action={`https://buttondown.com/api/emails/embed-subscribe/${encodeURIComponent(username)}`}
      method="post"
      target="_blank"
      className={`w-full max-w-md ${className}`}
    >
      <label htmlFor="newsletter-email" className="mono text-xs uppercase tracking-[0.3em] block mb-3">
        Alamat email
      </label>
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          id="newsletter-email"
          type="email"
          name="email"
          required
          autoComplete="email"
          placeholder="nama@email.com"
          className="serif flex-1 border-2 border-ink bg-paper text-ink px-4 py-3 text-lg"
        />
        <input type="hidden" value="1" name="embed" />
        <button
          type="submit"
          className="mono text-xs uppercase tracking-widest bg-ink text-paper px-6 py-3 border-2 border-ink"
        >
          Berlangganan
        </button>
      </div>
      <p className="serif text-sm mt-3 opacity-80">
        Gratis. Kami mengirim email konfirmasi dulu, dan Anda bisa berhenti kapan saja. Lihat{' '}
        <a href="/privacy" className="underline">Kebijakan Privasi</a>.
      </p>
    </form>
  );
}
