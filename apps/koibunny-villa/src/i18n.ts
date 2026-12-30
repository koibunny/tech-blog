import messages from './messages.json';

const requested = new URLSearchParams(location.search).get('lang');
export const language = requested === 'en' || requested === 'ja' ? requested : 'zh-cn';
const locales = { 'zh-cn': 'zh-CN', en: 'en-US', ja: 'ja-JP' };

export function tr(key: keyof typeof messages, ...values: unknown[]): string {
  const text = language === 'zh-cn' ? key : messages[key][language];
  return values.length ? text.replace(/\{(\d+)\}/g, (_, n) => String(values[n])) : text;
}

export function appUrl(url: URL) {
  if (language !== 'zh-cn') url.searchParams.set('lang', language);
  return url;
}

export function addLanguagePicker(host: HTMLElement) {
  const pick = document.createElement('select');
  pick.className = 'language-picker';
  pick.setAttribute('aria-label', tr('语言'));
  for (const [id, label] of Object.entries({ 'zh-cn': '简体中文', en: 'English', ja: '日本語' })) {
    pick.add(new Option(label, id, false, id === language));
  }
  pick.onchange = () => {
    const url = new URL(location.href);
    if (pick.value === 'zh-cn') url.searchParams.delete('lang');
    else url.searchParams.set('lang', pick.value);
    location.assign(url);
  };
  host.append(pick);
}

// Translate only the static shell, before the game or lab mounts any dynamic content.
export function initLanguage() {
  document.documentElement.lang = locales[language];
  if (language === 'zh-cn') return;
  const translate = (s: string) => {
    const key = s.trim() as keyof typeof messages;
    return Object.hasOwn(messages, key) ? s.replace(key, () => tr(key)) : s;
  };
  document.title = translate(document.title);
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  while (walker.nextNode()) {
    const node = walker.currentNode as Text;
    if (node.parentElement?.matches('script,style,noscript')) continue;
    node.data = translate(node.data);
  }
  document.querySelectorAll('[aria-label], [title]').forEach(el => {
    for (const attr of ['aria-label', 'title']) {
      const value = el.getAttribute(attr);
      if (value) el.setAttribute(attr, translate(value));
    }
  });
  document.querySelectorAll<HTMLAnchorElement>('a[href]').forEach(link => {
    const href = link.getAttribute('href')!;
    if (href.startsWith('../../')) link.href = '../../' + language + '/' + href.slice(6);
    else if (href.startsWith('./')) link.href = appUrl(new URL(link.href)).href;
  });
}
