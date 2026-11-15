import { defineConfig } from 'vite';
export default defineConfig({
  base: './',
  server: {
    proxy: { '/index.json': 'http://127.0.0.1:1321' }
  }
});
