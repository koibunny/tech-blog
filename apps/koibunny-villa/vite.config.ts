import { defineConfig } from 'vite';
export default defineConfig({
  base: './',
  build: { rollupOptions: { input: { main: 'index.html', lab: 'lab.html' } } },
  server: {
    proxy: { '/index.json': 'http://127.0.0.1:1321' }
  }
});
