// @ts-check
import { readFile, readdir, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// ENDEREÇO DO SITE
// No GitHub, o endereço é descoberto sozinho na hora de publicar (veja .github/workflows/deploy.yml).
// Quando o domínio da UNIFEI for liberado, configure-o em Settings → Pages e crie o arquivo public/CNAME.
const base = (process.env.BASE_PATH || '').replace(/\/$/, '');

// Links escritos nos textos como [assim](/processo-seletivo) precisam ganhar o nome do repositório.
/** @type {import('astro').AstroIntegration} */
const linksComBase = {
  name: 'links-com-base',
  hooks: {
    'astro:build:done': async ({ dir }) => {
      if (!base) return;
      const raiz = fileURLToPath(dir);
      const paginas = (await readdir(raiz, { recursive: true })).filter((f) => f.endsWith('.html'));
      for (const pagina of paginas) {
        const caminho = join(raiz, pagina);
        const html = await readFile(caminho, 'utf8');
        const novo = html.replace(/href="(\/(?!\/)[^"]*)"/g, (tudo, link) =>
          link === base || link.startsWith(`${base}/`) ? tudo : `href="${base}${link}"`,
        );
        if (novo !== html) await writeFile(caminho, novo);
      }
    },
  },
};

export default defineConfig({
  site: process.env.SITE_URL || 'https://peteletricaunifei.github.io',
  base: base || undefined,
  trailingSlash: 'ignore',
  integrations: [sitemap(), linksComBase],
});
