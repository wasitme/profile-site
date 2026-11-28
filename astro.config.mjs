// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import tailwindcss from '@tailwindcss/vite';

// TODO: set `site` to your real domain once deployed (Vercel / Cloudflare Pages)
export default defineConfig({
  site: 'https://example.com',
  integrations: [react()],
  vite: { plugins: [tailwindcss()] },
});
