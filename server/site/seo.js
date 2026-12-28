/** Page titles and descriptions set by hand in admin → SEO Settings. */

/** "https://www.tajdiscovery.com/ru/faq/?x=1", "ru/faq" and "/RU/faq" all mean "/ru/faq". */
function seoPath(value) {
  const path = String(value ?? '').trim().replace(/^https?:\/\/[^/]*/i, '').replace(/[?#].*$/, '').toLowerCase();
  const clean = `/${path}`.replace(/\/{2,}/g, '/').replace(/(.)\/$/, '$1');
  return clean === '/en' ? '/' : clean.replace(/^\/en\//, '/');
}

/** The entry for this address; an exact one wins over "/tours/*", and a later one over an earlier one. */
function findSeo(list, path) {
  const entries = (Array.isArray(list) ? list : []).filter((e) => e?.pagePath).map((e) => ({ ...e, pagePath: seoPath(e.pagePath) })).reverse();
  const exact = entries.find((e) => e.pagePath === path);
  if (exact) return exact;
  return entries
    .filter((e) => e.pagePath.endsWith('/*') && path.startsWith(e.pagePath.slice(0, -1)))
    .sort((a, b) => b.pagePath.length - a.pagePath.length)[0] || {};
}

/** A picture address that is safe to publish, or nothing. */
function seoImage(value, base) {
  const text = String(value ?? '').trim();
  if (!text) return '';
  try {
    const url = new URL(text, base);
    return /^https?:$/.test(url.protocol) ? url.href : '';
  } catch { return ''; }
}

module.exports = { seoPath, findSeo, seoImage };
