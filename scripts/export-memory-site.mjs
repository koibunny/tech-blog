// Windows fallback: export Hugo's actual rendered pages without Hugo disk writes.
// Run against a fresh production Hugo server, never against handwritten HTML.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const site = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const options = Object.fromEntries(process.argv.slice(2).map(arg => { const at = arg.indexOf('='); return [arg.slice(2, at), arg.slice(at + 1)]; }));
const source = new URL(options.from || 'http://127.0.0.1:1325/');
const website = new URL(options.website || 'http://127.0.0.1:4220/');
const output = path.resolve(options.output || path.join(site, 'public'));
fs.mkdirSync(output, { recursive: true });
const queue = ['/', '/sitemap.xml', '/robots.txt', '/index.xml', '/index.json'], done = new Set();
const records = [];
function enqueue(value, base) {
  if (!value || /^(?:data|javascript|mailto|tel):/i.test(value) || value.startsWith('#')) return;
  const url = new URL(value.replaceAll('&amp;', '&'), base);
  if (url.origin === source.origin && !done.has(url.pathname)) queue.push(url.pathname);
}
async function save(url) {
  const response = await fetch(url, { signal: AbortSignal.timeout(30000) });
  if (!response.ok) throw Error(`${response.status} ${url.href}`);
  const type = response.headers.get('content-type') || '';
  let bytes = Buffer.from(await response.arrayBuffer());
  if (/(?:html|css|javascript|xml|json|text\/plain)/i.test(type)) {
    let text = bytes.toString('utf8');
    if (type.includes('html')) {
      for (const match of text.matchAll(/(?:src|href|poster)\s*=\s*["']([^"']+)["']/gi)) enqueue(match[1], url);
      for (const match of text.matchAll(/\bsrcset\s*=\s*["']([^"']+)["']/gi)) for (const entry of match[1].split(',')) enqueue(entry.trim().split(/\s+/)[0], url);
    }
    if (type.includes('css')) for (const match of text.matchAll(/url\(["']?([^"')]+)["']?\)/g)) enqueue(match[1], url);
    if (type.includes('xml')) for (const match of text.matchAll(/<loc>([^<]+)<\/loc>/g)) enqueue(match[1], url);
    text = text.replaceAll(source.origin, website.origin);
    bytes = Buffer.from(text);
  }
  const relative = decodeURIComponent(url.pathname).replace(/^\/+/, '');
  const filename = relative.endsWith('/') || !path.extname(relative) ? path.join(relative, 'index.html') : relative;
  const target = path.resolve(output, filename);
  if (!target.startsWith(output + path.sep)) throw Error('Export path escaped destination');
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, bytes);
  records.push({ file: filename.replaceAll(path.sep, '/'), bytes: bytes.length });
}
while (queue.length) {
  const route = queue.shift();
  if (done.has(route)) continue;
  done.add(route);
  await save(new URL(route, source));
}
// Dynamic game imports and assets are intentionally not requested by the homepage crawler.
// Copy these exact already-built runtime files, without development source or review pages.
function copy(sourceFile, destination) {
  if (fs.statSync(sourceFile).isDirectory()) {
    fs.mkdirSync(destination, { recursive: true });
    for (const name of fs.readdirSync(sourceFile)) copy(path.join(sourceFile, name), path.join(destination, name));
  } else fs.writeFileSync(destination, fs.readFileSync(sourceFile));
}
copy(path.join(site, 'static/play/koibunny-villa'), path.join(output, 'play/koibunny-villa'));
// Keep Hugo's real not-found document; it need not be linked from another page.
await save(new URL('/404.html', source));
console.log(JSON.stringify({ output, renderedFiles: records.length, website: website.href }));
