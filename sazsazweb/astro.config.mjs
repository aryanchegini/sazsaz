// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import vercel from '@astrojs/vercel';
import sitemap from '@astrojs/sitemap';

// The site stays statically rendered for speed and SEO. The Vercel adapter is
// present only so individual endpoints (the contact form at /api/contact) can
// opt into on-demand server rendering via `export const prerender = false`.
export default defineConfig({
  site: 'https://sazsaz.com',
  output: 'static',
  adapter: vercel(),
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
