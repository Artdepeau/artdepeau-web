import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
export default defineConfig({
  site: 'https://artdepeau.care',
  trailingSlash: 'ignore',
  integrations: [sitemap()],
  build: { format: 'directory' },
  redirects: {
    '/tips/acne-diet': '/tips',
    '/programs/hydration': '/programs/acne-trouble',
    '/programs/premium': '/programs/acne-trouble',
    '/programs/hydration/custom-member': '/programs/acne-trouble/custom-member',
    '/programs/premium/pore-member': '/programs/acne-trouble/pore-member',
    '/programs/hydration/aquapeel-sono': '/programs/acne-trouble',
    '/programs/hydration/basic-hydration': '/programs/acne-trouble',
    '/programs/premium/aladdin-peel': '/programs/acne-trouble',
    '/programs/premium/pore-eraser': '/programs/acne-trouble',
    '/programs/premium/noble-injection': '/programs/acne-trouble',
    '/programs/premium/hifu-lifting': '/programs/acne-trouble',
    '/programs/acne-special': '/programs/acne-trouble',
    '/programs/acne-special/sono-probiotic': '/programs/acne-trouble',
    '/programs/acne-special/probiotic-ampoule': '/programs/acne-trouble/pore-firming',
    '/programs/acne-special/sono-calming': '/programs/acne-trouble',
    '/programs/acne-special/redness-probiotic': '/programs/acne-trouble/probiotic-therapy',
    '/programs/acne-special/exosome-mts': '/programs/acne-trouble/exosome-mts',
    '/programs/acne-special/pore-firming': '/programs/acne-trouble/pore-firming',
  },
});
