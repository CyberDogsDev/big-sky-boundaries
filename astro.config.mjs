import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://bigskyboundaries.com',
  trailingSlash: 'always',
  integrations: [sitemap()],
});
