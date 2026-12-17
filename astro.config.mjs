import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({
  site: 'https://artdepeau.care',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  build: { format: 'directory' },
  redirects: {
    '/programs/acne-special': '/programs/acne-trouble',
    '/programs/acne-special/sono-probiotic': '/programs/acne-trouble',
    '/programs/acne-special/probiotic-ampoule': '/programs/acne-trouble/pore-firming',
    '/programs/acne-special/sono-calming': '/programs/acne-trouble',
    '/programs/acne-special/redness-probiotic': '/programs/acne-trouble/probiotic-therapy',
    '/programs/acne-special/exosome-mts': '/programs/acne-trouble/exosome-mts',
    '/programs/acne-special/pore-firming': '/programs/acne-trouble/pore-firming',
  },
});
