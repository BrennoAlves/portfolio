import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from "@astrojs/sitemap";

import mdx from '@astrojs/mdx';

export default defineConfig({
  integrations: [sitemap(), mdx()],
  vite: {
    plugins: [tailwindcss()],
  },
  output: 'static',
  site: 'https://www.brennoalves.com',
});