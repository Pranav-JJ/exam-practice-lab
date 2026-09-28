/// <reference types="vitest/config" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// GitHub Pages serves the site from https://<owner>.github.io/<repository>/.
// The deploy workflow sets BASE_PATH=/<repository>/. Locally (and as a fallback)
// a relative base ('./') is used; with hash routing it works under any subpath.
const base = process.env.BASE_PATH || './';

export default defineConfig({
  base,
  plugins: [react()],
  test: {
    globals: true,
    environment: 'jsdom',
    setupFiles: ['./src/test/setup.ts'],
    css: false,
  },
});
