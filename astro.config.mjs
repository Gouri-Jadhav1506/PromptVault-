// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
export default defineConfig({
  site: 'https://promptseen.ai',
  integrations: [react()],

  server: {
    port: 8000
  },

  vite: {
    plugins: [tailwindcss()]
  }
});