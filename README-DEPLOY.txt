PKA FINAL LENGKAP
=================

Folder deploy:
PKA-Cloudflare-Pages/

Isi folder deploy:
- index.html
- 404.html
- styles.css
- script.js
- _headers
- robots.txt
- sitemap.xml
- assets/ (logo, foto, brand, OG)

CARA DEPLOY
Upload seluruh isi PKA-Cloudflare-Pages/ ke folder PKA-Cloudflare-Pages
di repository GitHub, atau push clone. Build output Cloudflare:
PKA-Cloudflare-Pages

FOLDER INI TIDAK MENGAKTIFKAN MAINTENANCE.
Landing page langsung tampil setelah deploy.

OPSIONAL — AKTIFKAN MAINTENANCE
1. Copy maintenance/maintenance.html ke PKA-Cloudflare-Pages/maintenance.html
2. Copy maintenance/_redirects ke PKA-Cloudflare-Pages/_redirects
3. Commit.
Isi _redirects:
/*  /maintenance  200

Jangan memakai target /maintenance.html karena Cloudflare Pages
menormalkan .html ke /maintenance dan dapat menyebabkan redirect loop.

MATIKAN MAINTENANCE
Hapus PKA-Cloudflare-Pages/_redirects, lalu commit.
