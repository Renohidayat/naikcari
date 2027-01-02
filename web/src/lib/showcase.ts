export interface ShowcaseConcept {
  title: string;
  desc: string;
  tags: string[];
  tone: 'sage' | 'sand' | 'leaf';
  variant: 'local' | 'landing' | 'shop';
  href: string;
  cta: string;
}

export const showcaseConcepts: ShowcaseConcept[] = [
  {
    title: 'Website usaha lokal',
    desc: 'Struktur standar untuk toko fisik atau jasa lokal: halaman layanan jelas, jam buka, info area layanan, tombol WhatsApp, dan tautan ke Profil Bisnis Google.',
    tags: ['Company profile', 'Google Maps', 'WhatsApp'],
    tone: 'sage',
    variant: 'local',
    href: '/layanan/pembuatan-website/',
    cta: 'Pelajari Pembuatan Website',
  },
  {
    title: 'Landing page promosi',
    desc: 'Satu halaman ringkas untuk satu penawaran: judul manfaat yang jelas, rincian cakupan, batas layanan, FAQ pembaca, dan tombol WhatsApp yang nyaman di ponsel.',
    tags: ['Satu penawaran', 'Promosi', 'Mobile-first'],
    tone: 'sand',
    variant: 'landing',
    href: '/layanan/landing-page/',
    cta: 'Pelajari Landing Page',
  },
  {
    title: 'Toko online rapi',
    desc: 'Katalog produk yang mudah dipindai: kategori jelas, foto konsisten, deskripsi singkat, dan jalur pemesanan yang tidak berbelit.',
    tags: ['Katalog', 'Toko online', 'Marketplace'],
    tone: 'leaf',
    variant: 'shop',
    href: '/layanan/pembuatan-website/',
    cta: 'Diskusikan Toko Online',
  },
];
