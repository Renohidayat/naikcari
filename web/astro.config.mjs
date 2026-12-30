import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import tailwindcss from '@tailwindcss/vite';

const EXCLUDED_PATHS = new Set([
  '/audit-seo-gratis/hasil/',
  '/order/',
  '/order/status/',
  '/admin/',
  '/admin',
  '/404/',
  '/404',
]);

export default defineConfig({
  site: process.env.PUBLIC_SITE_URL || 'https://naikcari.id',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => !EXCLUDED_PATHS.has(new URL(page).pathname),
    }),
  ],
  vite: {
    plugins: [tailwindcss()],
  },
});
