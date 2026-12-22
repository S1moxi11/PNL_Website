import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// GitHub Pages sert le projet sous /PNL_Website/. Pour un domaine à la racine :
//   SITE=https://exemple.fr BASE=/ npm run build
export default defineConfig({
  site: process.env.SITE ?? 'https://s1moxi11.github.io',
  base: process.env.BASE ?? '/PNL_Website',
  trailingSlash: 'always',
  integrations: [sitemap()],
  build: { inlineStylesheets: 'auto' },
  devToolbar: { enabled: false },
});
