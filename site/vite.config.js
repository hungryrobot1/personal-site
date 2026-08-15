import { defineConfig } from 'vite';
import { resolve } from 'node:path';

export default defineConfig({
  // Relative base so the build works unmodified whether it's served from a
  // GitHub Pages project path (username.github.io/repo/) or a future custom
  // domain at the root — no need to know which in advance.
  base: './',
  build: {
    outDir: '../docs',
    emptyOutDir: true,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        essay: resolve(__dirname, 'essay.html'),
      },
    },
  },
});
