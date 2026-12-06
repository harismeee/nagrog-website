# Menambah dan memperbarui konten

1. Tambah atau ubah berkas Markdown di `content/` (artikel: `content/articles/<slug>.md`).
2. `git add . && git commit -m "pesan" && git push`
3. Di VPS: `~/deploy-site.sh nagrog` (atau `~/deploy-site.sh nagrog --if-changed` agar hanya jalan jika ada commit baru).

Panduan lengkap ada di `README.md` dan `DEPLOY-GUIDE.md`.
