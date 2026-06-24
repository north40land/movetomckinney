import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// IMPORTANT: change `site` to your real production domain before deploying.
// It is used to generate absolute URLs for canonical tags, sitemap.xml,
// Open Graph images, and JSON-LD structured data.
export default defineConfig({
  site: 'https://www.mckinneytxliving.com',
  trailingSlash: 'ignore',
  integrations: [
    sitemap({
      changefreq: 'weekly',
      priority: 0.7,
      lastmod: new Date(),
      // Keep noindex/legal pages out of the sitemap.
      filter: (page) => !page.includes('/privacy'),
    }),
  ],
  build: {
    inlineStylesheets: 'auto',
  },
});
