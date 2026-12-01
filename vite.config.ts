import { defineConfig } from 'vite';

export default defineConfig({
  // Relative asset paths: the same build works at a domain root and under
  // https://doubled1302.github.io/my-portfolio/.
  base: './',
  server: {
    port: 5173,
    open: false
  },
  build: {
    outDir: 'dist',
    sourcemap: false
  }
});
