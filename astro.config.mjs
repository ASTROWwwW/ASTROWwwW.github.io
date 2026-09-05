import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';

export default defineConfig({
  site: 'https://astrxwledev.github.io',
  base: '/portfolio',
  trailingSlash: 'ignore',
  integrations: [tailwind()],
  build: {
    inlineStylesheets: 'auto'
  }
});
