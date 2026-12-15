import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({
  site: 'https://artdepeau.care',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  build: { format: 'directory' },
  redirects: {
    '/programs/acne-special/sono-probiotic': '/programs/acne-special/sono-calming',
    '/programs/acne-special/probiotic-ampoule': '/programs/acne-special/pore-firming',
  },
});
