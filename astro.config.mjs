import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import fs from 'node:fs';
import path from 'node:path';

const deepReviewedBrands = new Set(
  fs
    .readdirSync(path.resolve('src/content/brand-reviews'))
    .filter((f) => f.endsWith('.md'))
    .map((f) => f.replace(/\.md$/, ''))
);

export default defineConfig({
  site: 'https://jichangmi.blog',
  output: 'static',
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (page) => {
        if (page.endsWith('/search/') || page.endsWith('/404/') || page.endsWith('/404.html')) {
          return false;
        }
        const brandMatch = page.match(/\/brands\/([^/]+)\/$/);
        if (brandMatch) {
          return deepReviewedBrands.has(brandMatch[1]);
        }
        return true;
      },
    }),
  ],
});
