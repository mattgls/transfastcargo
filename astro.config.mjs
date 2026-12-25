import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://mgui.fr',
  markdown: {
    shiki: {
      theme: 'github-light',
    },
  },
});
