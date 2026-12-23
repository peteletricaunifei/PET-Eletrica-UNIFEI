// @ts-check
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// ENDEREÇO DO SITE
// No GitHub, o endereço é descoberto sozinho na hora de publicar (veja .github/workflows/deploy.yml).
// Quando o domínio da UNIFEI for liberado, configure-o em Settings → Pages e crie o arquivo public/CNAME.
export default defineConfig({
  site: process.env.SITE_URL || 'https://peteletricaunifei.github.io',
  base: process.env.BASE_PATH || undefined,
  trailingSlash: 'ignore',
  integrations: [sitemap()],
});
