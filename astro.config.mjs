import { defineConfig } from 'astro/config';

const site = process.env.SITE_URL || 'https://versalo-landing.pages.dev';

export default defineConfig({
  site,
  output: 'static',
  build: {
    inlineStylesheets: 'always',
  },
});
