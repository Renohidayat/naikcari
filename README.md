# NaikCari

Platform web statis dan REST API untuk layanan SEO, pembuatan website, dan pembuatan aplikasi UMKM Indonesia.

## Struktur

- `web/` — Frontend statis (Astro 7, Tailwind CSS 4, TypeScript)
- `api/` — Backend REST API (Go 1.27)
- `docker-compose.yml` — PostgreSQL lokal

## Menjalankan Frontend

Butuh Node.js `>= 22.23.4`.

```bash
cd web
npm ci
npm run dev
```

Buka `http://localhost:4321`.

## Verifikasi Sebelum Push

```bash
cd web
npm run check
npm run build
npm run check:seo
```

## Aturan Kolaborasi

- Buat branch baru dari `main` (mis. `feat/revamp-ui`), jangan push langsung ke `main`.
- Buka Pull Request ke `main` dan pastikan seluruh cek CI lulus.
- Jangan commit `.env`, API key, atau data fiktif (harga/kontak/testimoni yang belum final ditandai `[ISI]`).
- Frontend di folder `web/` dikerjakan di branch terpisah, animasi memakai GSAP dan ikon memakai Lucide.