import { defineConfig } from 'vite';
import edge from '../../edgeone.json' with { type: 'json' };

// Keep the HTML fallback for static hosts that cannot set response headers.
// frame-ancestors is only honored in the actual HTTP header.
const policy = edge.headers[0].headers.find(h => h.key === 'Content-Security-Policy')!.value.split('; frame-ancestors')[0];
export default defineConfig({
  base: './',
  plugins: [{
    name: 'static-page-policy',
    apply: 'build',
    transformIndexHtml(html) {
      return html.replace(/<meta charset="utf-8">/i, tag =>
        tag + '<meta http-equiv="Content-Security-Policy" content="' + policy + '"><meta name="referrer" content="strict-origin-when-cross-origin">');
    }
  }],
  build: {
    rolldownOptions: {
      input: { main: 'index.html', lab: 'lab.html' },
      // Cache the WebGL renderer independently when the villa layout changes.
      output: {
        codeSplitting: {
          groups: [{
            name: 'three-renderer',
            test: /[\\/]three[\\/]build[\\/]three\.module\.js$/,
            includeDependenciesRecursively: false
          }]
        }
      }
    }
  },
  server: {
    host: '127.0.0.1',
    cors: false,
    proxy: { '/index.json': 'http://127.0.0.1:1321' }
  }
});
