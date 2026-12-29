// @ts-check
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://fasolo.ia.br',
  trailingSlash: 'always',
  // Paginas internas ficam fora do sitemap (e tem noindex via meta e
  // X-Robots-Tag no vercel.json). Nao usar Disallow no robots.txt para elas:
  // bloquear o rastreio esconde o noindex do Google.
  integrations: [mdx(), sitemap({ filter: (page) => !page.includes('/esim-discord') })],
  vite: {
    plugins: [tailwindcss()],
  },
});
