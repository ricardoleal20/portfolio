import react from '@vitejs/plugin-react';
import path from 'path';
import { defineConfig } from 'vite';

export default defineConfig(() => {
  return {
    // Relative base so the build works on GitHub Pages project pages
    // (https://ricardoleal20.github.io/portfolio/) and with a custom
    // domain alike.
    base: './',
    plugins: [react()],
    resolve: {
      alias: {
        '@': path.resolve(import.meta.dirname, '.'),
      },
    },
  };
});
