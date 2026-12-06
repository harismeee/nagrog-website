# Nagrog Corp — situs media

Situs Nagrog (https://nagrog.com): Next.js + Tailwind, konten berupa berkas Markdown di folder `content/`.
Situs dibangun menjadi **situs statis** dan disajikan oleh Caddy di VPS sendiri. Tidak memakai Vercel.

## Struktur

```
app/            halaman (Next.js App Router)
components/     komponen bersama
content/        artikel, magazine, komik, game (Markdown + frontmatter)
lib/            pembaca konten dan pengaturan situs (site-config.ts)
public/         berkas statis (logo, robots.txt, favicon)
```

## Menambah artikel

1. Buat berkas `content/articles/<slug>.md` dengan frontmatter (title, date, category, excerpt, metaTitle, metaDescription, ...). Lihat berkas yang ada sebagai contoh.
2. Commit dan push ke GitHub.
3. Terbitkan ke VPS (lihat bawah).

## Menerbitkan ke VPS

Di VPS (user `deploy`) jalankan skrip `deploy-site.sh`:

```
~/deploy-site.sh nagrog
```

Skrip mengambil kode terbaru dari GitHub, membangun situs statis di container Node sementara,
memeriksa hasilnya, lalu menggantinya di Caddy. Jika build gagal, situs yang tayang tidak diubah.
Versi sebelumnya dicadangkan otomatis di `~/nagrog-site/`.

## Analytics (opsional)

`lib/site-config.ts` berisi pengaturan Umami. Isi `umamiWebsiteId` untuk mengaktifkan analytics tanpa cookie,
lalu terbitkan ulang. Jika dikosongkan, tidak ada skrip analytics yang dimuat.

## Pengembangan lokal

```
npm ci
npm run dev
```
