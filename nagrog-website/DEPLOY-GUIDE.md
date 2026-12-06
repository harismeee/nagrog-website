# Panduan Deploy (VPS)

Nagrog dihosting di VPS sendiri, bukan Vercel.

- Caddy (container `sites-web`) menyajikan HTTPS otomatis untuk `nagrog.com` dan `karyago.my.id`.
- Berkas situs Nagrog ada di `~/nagrog-site/public` (hasil build statis).
- Skrip `~/deploy-site.sh nagrog` membangun ulang dan menerbitkan.

## DNS

Di pengelola domain, record `A` untuk `@` dan `www` menunjuk ke IP VPS. Tidak ada record Vercel.

## Rollback

Cadangan versi sebelumnya: `~/nagrog-site/prev-*.tar.gz` (5 terakhir). Untuk mengembalikan:

```
cd ~/nagrog-site/public && find . -mindepth 1 -delete && tar xzf ~/nagrog-site/prev-<tanggal>.tar.gz
```

## Memeriksa

```
docker logs --tail 30 sites-web
curl -sI https://nagrog.com | head -5
```
