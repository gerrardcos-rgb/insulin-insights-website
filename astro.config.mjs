import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://insulininsights.com.au',
  integrations: [tailwind({ applyBaseStyles: false }), sitemap({ filter: (page) => !page.includes('/contact-thanks') })],
  build: { inlineStylesheets: 'auto' },
  compressHTML: true,
});
