/**
 * Dil, adresten okunur: /tr/... Türkçe, geri kalan her şey İngilizce.
 * Her adres yalnız kendi dilinin metnini basar; arama motorları iki dili
 * ayrı sayfalar olarak görür (hreflang bağları BaseLayout'ta).
 */
export type Lang = 'en' | 'tr';

export function langOf(url: URL): Lang {
  return url.pathname === '/tr' || url.pathname.startsWith('/tr/') ? 'tr' : 'en';
}

/** Dilden bağımsız sayfa yolunu ("/cv") o dilin adresine çevirir ("/tr/cv/").
 *  Dosyalara, dış adreslere, # ve mailto bağlantılarına dokunmaz. */
export function localize(path: string, lang: Lang): string {
  if (!path.startsWith('/') || /\.[a-z0-9]+$/i.test(path)) return path;
  const [, clean, tail] = path.match(/^([^?#]*)(.*)$/)!;
  const base = clean.replace(/\/+$/, '') + '/';
  return (lang === 'tr' ? '/tr' : '') + base + tail;
}
