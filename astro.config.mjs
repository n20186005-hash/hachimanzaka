// @ts-check
import { defineConfig, sessionDrivers } from 'astro/config';
import cloudflare from '@astrojs/cloudflare';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: process.env.SITE_URL || 'https://hachimanzaka.com',
  output: 'server',
  // The guide does not use server-side sessions. Avoid provisioning a Workers KV namespace.
  session: { driver: sessionDrivers.lruCache() },
  adapter: cloudflare({
    imageService: 'passthrough',
  }),
  vite: {
    plugins: [tailwindcss()],
  },
});
