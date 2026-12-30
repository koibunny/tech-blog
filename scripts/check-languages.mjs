// Run after Hugo. Works for both root domains and project subdirectories.
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';

const output = path.resolve(process.argv[2] || 'public');
const read = file => fs.readFileSync(path.join(output, file), 'utf8');
const languages = { 'zh-CN': '', 'en-US': 'en/', 'ja-JP': 'ja/' };
const attrs = tag => Object.fromEntries(
  [...tag.matchAll(/\s([\w-]+)=(?:"([^"]*)"|'([^']*)'|([^\s>]+))/g)]
    .map(([, key, a, b, c]) => [key, (a ?? b ?? c).replaceAll('&amp;', '&')])
);
const links = html => [...html.matchAll(/<(?:link|a|script|img|video|source|use)\b[^>]*>/g)].map(m => attrs(m[0]));
const base = new URL(links(read('index.html')).find(link => link.rel === 'canonical').href);
const files = new Set(fs.readdirSync(output, {recursive: true}).map(file => file.split(path.sep).join('/')));

function localFile(url) {
  assert.ok(url.pathname.startsWith(base.pathname), 'Outside base URL ' + url);
  const file = decodeURIComponent(url.pathname.slice(base.pathname.length));
  return !file || file.endsWith('/') ? file + 'index.html' : file;
}

const pages = new Map();
let checked = 0;
for (const file of files) {
  if (!file.endsWith('.html') || file.startsWith('play/')) continue;
  const html = read(file);
  if (!html.includes('data-language-menu')) continue;
  const lang = attrs(html.match(/<html\b[^>]*>/)[0]).lang;
  assert.ok(Object.hasOwn(languages, lang), file);
  const prefix = languages[lang];
  const refs = links(html);
  const canonical = new URL(refs.find(link => link.rel === 'canonical').href);
  assert.equal(localFile(canonical), file);
  const switches = refs.filter(link => link.lang && link.hreflang);
  assert.equal(switches.length, 3, file);
  const targets = {};
  for (const locale of Object.keys(languages)) {
    const option = switches.find(link => link.lang === locale);
    const alternate = refs.find(link => link.rel === 'alternate' && link.hreflang === locale);
    assert.ok(option && alternate, file + ' missing ' + locale);
    assert.equal(new URL(option.href, base).href, alternate.href, file);
    targets[locale] = localFile(new URL(option.href, base));
  }
  assert.equal(targets[lang], file);
  pages.set(file, targets);
  for (const ref of refs) {
    const value = ref.href || ref.src || ref['data-src'];
    if (!value || value.startsWith('#')) continue;
    const url = new URL(value, canonical);
    if (url.origin !== base.origin) continue;
    const target = localFile(url);
    assert.ok(files.has(target), file + ' missing ' + target);
    if (target.startsWith('play/') && target.endsWith('.html')) {
      assert.equal(url.searchParams.get('lang'), prefix ? prefix.slice(0, -1) : null, file + ' → ' + value);
    } else if (!ref.hreflang && (target.endsWith('.html') || target.endsWith('index.xml'))) {
      assert.equal(target.match(/^(en\/|ja\/)/)?.[0] || '', prefix, file + ' → ' + value);
    }
    checked++;
  }
}

for (const [file, targets] of pages) {
  for (const target of Object.values(targets)) {
    assert.deepEqual(pages.get(target), targets, 'No reciprocal translation for ' + file + ' → ' + target);
  }
}
for (const prefix of Object.values(languages)) {
  const catalog = JSON.parse(read(prefix + 'index.json'));
  assert.equal(catalog.siteBase, base.pathname + prefix);
  for (const section of ['', 'about/', 'projects/', 'posts/', 'skills/', 'tags/', 'gallery/', 'videos/', 'ai-lab/']) {
    assert.ok(pages.has(prefix + section + 'index.html'), 'Missing section ' + prefix + section);
  }
  for (const kind of ['articles', 'projects', 'skills', 'albums', 'videos']) {
    for (const entry of catalog[kind]) {
      assert.ok(entry.url.startsWith(catalog.siteBase), entry.url);
      assert.ok(pages.has(localFile(new URL(entry.url, base))), entry.url);
    }
  }
}
console.log('Language checks passed', base.href, pages.size, 'pages,', checked, 'local references');
