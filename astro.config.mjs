// astro.config.mjs
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://helenramsay.github.io',
  output: 'static',
  integrations: [
    sitemap({
      filter: (page) => {
        return !page.endsWith('/cv');
      },
    }),
  ],
});