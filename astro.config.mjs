import { readdirSync, renameSync, existsSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

/**
 * Türkçe sayfalar: src/pages altındaki her sayfa bir de /tr/ altında yayınlanır.
 * Sayfa dosyası tektir; dilini adresten okur (src/lib/i18n.ts).
 */
function turkishRoutes() {
  return {
    name: 'turkish-routes',
    hooks: {
      'astro:config:setup'({ injectRoute, config }) {
        const pages = fileURLToPath(new URL('./pages/', config.srcDir));
        for (const file of readdirSync(pages, { recursive: true })) {
          if (!file.endsWith('.astro')) continue;
          const route = file.replaceAll('\\', '/').replace(/\.astro$/, '').replace(/(^|\/)index$/, '');
          injectRoute({ pattern: `/tr/${route}`, entrypoint: `./src/pages/${file}` });
        }
      },
      // Cloudflare, /tr/ altındaki bulunamayan adreslerde en yakın 404.html'i sunar
      'astro:build:done'({ dir }) {
        const from = fileURLToPath(new URL('./tr/404/index.html', dir));
        if (existsSync(from)) renameSync(from, fileURLToPath(new URL('./tr/404.html', dir)));
      },
    },
  };
}

// https://astro.build
export default defineConfig({
  site: 'https://ozyurt.dev',
  trailingSlash: 'ignore',
  build: {
    format: 'directory',
  },
  integrations: [
    turkishRoutes(),
    sitemap({
      filter: (page) => !page.includes('/404'),
      i18n: { defaultLocale: 'en', locales: { en: 'en', tr: 'tr' } },
    }),
  ],
});
