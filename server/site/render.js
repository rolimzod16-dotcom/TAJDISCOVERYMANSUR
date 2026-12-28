const { LANGS, UI, SEO, COUNTRIES, SERVICES, PROFILE } = require('./content');
const { findSeo, seoImage } = require('./seo');
const { GUIDES, GUIDE_LANGS, CHECKED, TOUR_SEO } = require('./guides');
const { photo } = require('./catalog');

const SITE_URL = (process.env.SITE_URL || 'https://www.tajdiscovery.com').replace(/\/$/, '');
const HERO = photo('f23d9912-f381-46e2-ae7a-68a38d4a4fa4');
const ABOUT = photo('67c32660-f17f-421f-ab80-918d5320c036');

const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const jsonLd = (o) => `<script type="application/ld+json">${JSON.stringify(o).replace(/</g, '\\u003c')}</script>`;
const cut = (s, n) => { const t = String(s).replace(/\s+/g, ' ').trim(); return t.length <= n ? t : `${t.slice(0, n - 1).replace(/\s+\S*$/, '')}…`; };
const paras = (s) => String(s).split(/\n+/).filter((p) => p.trim()).map((p) => `<p>${esc(p.trim())}</p>`).join('');

/** Everything a template needs for one language. */
function context(lang, db) {
  const i = LANGS.indexOf(lang);
  const c = db.settings?.contacts || {};
  return {
    lang, i, c,
    t: (key) => UI[key]?.[i] ?? key,
    pick: (arr) => arr[i],
    url: (path) => (lang === 'en' ? path : `/${lang}${path === '/' ? '' : path}`),
    wa: (text) => `https://wa.me/${String(c.whatsapp || '').replace(/\D/g, '')}?text=${encodeURIComponent(text)}`,
    social: db.settings?.social || {},
    pageSeo: db.pageSeo,
  };
}

function img(p, { alt = '', sizes = '100vw', eager = false, cls = '' } = {}) {
  if (!p) return `<div class="ph ${cls}" aria-hidden="true"></div>`;
  const dims = p.w ? ` width="${p.w}" height="${p.h}"` : '';
  const set = p.srcset ? ` srcset="${p.srcset}" sizes="${sizes}"` : '';
  return `<img class="${cls}" src="${esc(p.src)}"${set}${dims} alt="${esc(alt)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'}>`;
}

function layout(x, { path, title, description, body, ld = [], noindex = false, image, preload = '', waText, bar = true, only = LANGS }) {
  const abs = (l) => SITE_URL + (l === 'en' ? path : `/${l}${path === '/' ? '' : path}`);
  const own = findSeo(x.pageSeo, abs(x.lang).slice(SITE_URL.length) || '/');
  const text = (v) => String(v ?? '').replace(/\s+/g, ' ').trim();
  title = text(own.title) || title;
  description = text(own.description) || description;
  const keywords = text(own.keywords);
  const ogImage = seoImage(own.ogImage, SITE_URL) || new URL(image || '/img/og.jpg', SITE_URL).href;
  const nav = [['tours', '/tours'], ['services', '/services'], ['faq', '/faq'], ['about', '/about'], ['contact', '/contact']];
  const links = nav.map(([k, p]) => `<a href="${x.url(p)}"${path === p ? ' aria-current="page"' : ''}>${x.t(k)}</a>`).join('');
  const names = { en: 'English', ru: 'Русский', tg: 'Тоҷикӣ' };
  const langs = LANGS.map((l) => `<a href="${(only.includes(l) ? abs(l) : `${SITE_URL}/${l}`).slice(SITE_URL.length) || '/'}" hreflang="${l}" lang="${l}"${l === x.lang ? ' aria-current="true"' : ''}>${names[l]}</a>`).join('');
  const wa = esc(x.wa(waText || x.t('waHello')));
  const telegram = x.c.telegram ? `https://t.me/${String(x.c.telegram).replace(/^@/, '')}` : '';
  return `<!doctype html>
<html lang="${x.lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(title)}</title>
<meta name="description" content="${esc(description)}">${keywords ? `\n<meta name="keywords" content="${esc(keywords)}">` : ''}
${noindex ? '<meta name="robots" content="noindex">' : `<link rel="canonical" href="${abs(x.lang)}">
${only.map((l) => `<link rel="alternate" hreflang="${l}" href="${abs(l)}">`).join('\n')}
<link rel="alternate" hreflang="x-default" href="${abs('en')}">`}
<meta name="yandex-verification" content="4066082b09555041">
<meta name="theme-color" content="#0f2b3d">
<meta property="og:type" content="website">
<meta property="og:site_name" content="TajDiscovery">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(description)}">
<meta property="og:url" content="${abs(x.lang)}">
<meta property="og:image" content="${esc(ogImage)}">
<meta property="og:locale" content="${{ en: 'en_GB', ru: 'ru_RU', tg: 'tg_TJ' }[x.lang]}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
${preload}
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Source+Sans+3:wght@400;600;700&family=Source+Serif+4:opsz,wght@8..60,500;8..60,600&display=swap">
<link rel="stylesheet" href="/css/site.css?v=2">
<script src="/js/site.js?v=1" defer></script>
${ld.map(jsonLd).join('\n')}
</head>
<body>
<a class="skip" href="#main">${x.t('skip')}</a>
<header class="top">
  <div class="wrap top-in">
    <a class="logo" href="${x.url('/')}">TajDiscovery</a>
    <nav class="nav" aria-label="${x.t('menu')}">${links}</nav>
    <details class="lang"><summary aria-label="${x.t('language')}">${x.lang.toUpperCase()}</summary><div class="pop">${langs}</div></details>
    <a class="btn small" href="#request">${x.t('getQuote')}</a>
    <details class="burger"><summary>${x.t('menu')}</summary><div class="pop">${links}</div></details>
  </div>
</header>
<main id="main">${body}</main>
<footer class="foot">
  <div class="wrap foot-in">
    <div><a class="logo" href="${x.url('/')}">TajDiscovery</a><p>${x.t('footer')}</p></div>
    <nav aria-label="TajDiscovery">${links}${GUIDE_LANGS.includes(x.lang) ? `<a href="${x.url('/guides')}">${x.t('guides')}</a>` : ''}</nav>
    <div class="foot-contact">
      ${x.c.phone ? `<a href="tel:${esc(x.c.phone.replace(/[^\d+]/g, ''))}">${esc(x.c.phone)}</a>` : ''}
      ${x.c.email ? `<a href="mailto:${esc(x.c.email)}">${esc(x.c.email)}</a>` : ''}
      <a href="${wa}" rel="noopener">WhatsApp</a>
      ${telegram ? `<a href="${esc(telegram)}" rel="noopener">Telegram</a>` : ''}
      ${x.social.instagram ? `<a href="${esc(x.social.instagram.split('?')[0])}" rel="noopener">Instagram</a>` : ''}
    </div>
  </div>
  <p class="wrap copy">© ${new Date().getFullYear()} TajDiscovery</p>
</footer>
${bar ? `<div class="bar"><a class="btn ghost" href="${wa}" rel="noopener">WhatsApp</a><a class="btn" href="#request">${x.t('getQuote')}</a></div>` : ''}
</body>
</html>`;
}

const facts = (x, t) => [
  t.days && `${t.days} ${x.t('days')}`,
  t.difficulty && x.t(t.difficulty),
  t.group && x.t('upTo').replace('{n}', t.group),
].filter(Boolean);

function card(x, t, level = 'h3') {
  return `<article class="card" data-days="${t.days || 0}" data-countries="${esc(t.countries.join(' '))}">
  <div class="card-img">${img(t.photo, { alt: t.name, sizes: '(min-width:1000px) 380px, (min-width:640px) 50vw, 100vw' })}${t.days ? `<span class="tag">${t.days} ${x.t('days')}</span>` : ''}</div>
  <div class="card-body">
    <${level}><a href="${x.url(`/tours/${t.slug}`)}">${esc(t.name)}</a></${level}>
    <p class="muted">${esc(cut(t.description, 135))}</p>
    <p class="card-foot"><span>${esc(facts(x, t).slice(1).join(', '))}</span><span class="more" aria-hidden="true">${x.t('viewTour')}</span></p>
  </div>
</article>`;
}

function months(x) {
  const now = new Date();
  const locale = { en: 'en-GB', ru: 'ru-RU', tg: 'tg-TJ' }[x.lang];
  return Array.from({ length: 14 }, (_, k) => {
    const d = new Date(Date.UTC(now.getUTCFullYear(), now.getUTCMonth() + k, 1));
    const value = d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
    const label = d.toLocaleDateString(locale, { month: 'long', year: 'numeric', timeZone: 'UTC' });
    return `<option value="${value}">${esc(label[0].toUpperCase() + label.slice(1))}</option>`;
  }).join('');
}

/** The one request form used on every page. Works without JavaScript too. */
function form(x, { tours = [], selected = '', subject = '', error = '', values = {} } = {}) {
  const v = (k) => esc(values[k] || '');
  const choose = subject
    ? `<input type="hidden" name="tourName" value="${esc(subject)}">`
    : `<label>${x.t('fTour')}<select name="tourName"><option value="Help me choose">${x.t('fUnsure')}</option>${tours.map((t) => `<option value="${esc(t.englishName)}"${t.englishName === selected ? ' selected' : ''}>${esc(t.name)}</option>`).join('')}</select></label>`;
  return `<form class="req" action="/api/inquiry" method="post" novalidate data-err-name="${x.t('fErrName')}" data-err-contact="${x.t('fErrContact')}" data-err-send="${x.t('fErrSend')}" data-sending="${x.t('fSending')}">
  <input type="hidden" name="lang" value="${x.lang}">
  ${choose}
  <label>${x.t('fName')}<input name="name" autocomplete="name" required maxlength="100" value="${v('name')}"></label>
  <label>${x.t('fContact')}<input name="contact" required maxlength="120" aria-describedby="contact-hint" value="${v('contact')}"><small id="contact-hint">${x.t('fContactHint')}</small></label>
  <div class="two">
    <label>${x.t('fWhen')}<select name="travelDates"><option value="Not decided yet">${x.t('fFlexible')}</option>${months(x)}</select></label>
    <label>${x.t('fPeople')}<input name="travelers" type="number" inputmode="numeric" min="1" max="50" value="${v('travelers') || 2}"></label>
  </div>
  <label>${x.t('fMessage')}<textarea name="message" rows="3" maxlength="2000">${v('message')}</textarea></label>
  <label class="hp" aria-hidden="true">Website<input name="website" tabindex="-1" autocomplete="off"></label>
  <p class="err" role="alert"${error ? '' : ' hidden'}>${esc(error)}</p>
  <button class="btn wide" type="submit">${x.t('fSend')}</button>
  <p class="fine">${x.t('fPrivacy')}</p>
</form>`;
}

function requestSection(x, opts = {}) {
  const row = (label, html) => (html ? `<div><dt>${label}</dt><dd>${html}</dd></div>` : '');
  return `<section class="request" id="request"><div class="wrap request-in">
  <div>
    <h2>${x.t('formTitle')}</h2>
    <p class="lead">${x.t('formText')}</p>
    <a class="btn wa" href="${esc(x.wa(opts.waText || x.t('waHello')))}" rel="noopener">${x.t('whatsapp')}</a>
    <dl class="contacts">
      ${row(x.t('phone'), x.c.phone && `<a href="tel:${esc(x.c.phone.replace(/[^\d+]/g, ''))}">${esc(x.c.phone)}</a>`)}
      ${row(x.t('email'), x.c.email && `<a href="mailto:${esc(x.c.email)}">${esc(x.c.email)}</a>`)}
      ${row(x.t('office'), x.c.address && esc(x.c.address))}
      ${row(x.t('hours'), x.c.hours && esc(x.c.hours))}
    </dl>
  </div>
  <div class="panel">${form(x, opts)}</div>
</div></section>`;
}

const faqList = (items) => `<div class="faq">${items.map((f) => `<details><summary>${esc(f.q)}</summary><p>${esc(f.a)}</p></details>`).join('')}</div>`;

function crumbs(x, trail) {
  const all = [[x.t('home'), '/'], ...trail];
  return {
    html: `<nav class="crumbs" aria-label="Breadcrumb">${all.map(([n, p], k) => (k < all.length - 1 ? `<a href="${x.url(p)}">${esc(n)}</a>` : `<span aria-current="page">${esc(n)}</span>`)).join('<i aria-hidden="true">/</i>')}</nav>`,
    ld: { '@context': 'https://schema.org', '@type': 'BreadcrumbList', itemListElement: all.map(([name, p], k) => ({ '@type': 'ListItem', position: k + 1, name, item: SITE_URL + x.url(p) })) },
  };
}

function agencyLd(x) {
  return {
    '@context': 'https://schema.org', '@type': 'TravelAgency', '@id': `${SITE_URL}/#agency`, name: 'TajDiscovery', url: `${SITE_URL}/`, image: `${SITE_URL}/img/og.jpg`,
    telephone: x.c.phone, email: x.c.email, areaServed: ['Tajikistan', 'Kyrgyzstan', 'Uzbekistan'],
    address: { '@type': 'PostalAddress', streetAddress: x.c.address, addressLocality: 'Dushanbe', addressCountry: 'TJ' },
  };
}

function profile(x) {
  const W = 1000, H = 300, base = 250, X = (k) => 50 + (k * (W - 100)) / (PROFILE.length - 1), Y = (m) => base - (m / 4655) * 195;
  const pts = PROFILE.map(([, m], k) => [X(k), Y(m)]);
  const line = pts.map(([a, b]) => `${a.toFixed(0)},${b.toFixed(0)}`).join(' ');
  return `<div class="profile-scroll" tabindex="0" role="group" aria-label="${x.t('profileTitle')}"><svg class="profile" viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(PROFILE.map(([n, m]) => `${x.pick(n)} ${m} m`).join(', '))}">
  <polygon class="hill" points="${X(0)},${base} ${line} ${X(PROFILE.length - 1)},${base}"/><polyline class="ridge" points="${line}"/>
  ${PROFILE.map(([n, m], k) => `<g${m === 4655 ? ' class="peak"' : ''}><circle cx="${pts[k][0]}" cy="${pts[k][1]}" r="5"/><text x="${pts[k][0]}" y="${pts[k][1] - 14}">${m}</text><text class="name" x="${pts[k][0]}" y="${base + 26}">${esc(x.pick(n))}</text></g>`).join('')}
</svg></div>`;
}

function serviceCards(x) {
  return `<ul class="services">${Object.entries(SERVICES).map(([slug, s]) => `<li><a href="${x.url(`/services/${slug}`)}">${x.pick(s.name)}</a><p>${x.pick(s.short)}</p></li>`).join('')}</ul>`;
}

function home(x, { tours, faqs, reviews }) {
  const [title, description] = SEO.home[x.i];
  const trans = tours.find((t) => t.id === 11);
  const body = `
<section class="hero">
  ${img(HERO, { alt: x.t('heroCaption'), eager: true, cls: 'hero-img' })}
  <div class="wrap hero-in">
    <h1>${x.t('heroTitle')}</h1>
    <p>${x.t('heroText')}</p>
    <div class="acts"><a class="btn" href="#request">${x.t('getQuote')}</a><a class="btn light" href="${esc(x.wa(x.t('waHello')))}" rel="noopener">${x.t('whatsapp')}</a></div>
  </div>
  <span class="hero-cap">${x.t('heroCaption')}</span>
</section>
<section class="find"><div class="wrap find-in"><h2>${x.t('findTitle')}</h2><div class="chips">
  <a href="${x.url('/tours')}?days=short">${x.t('short')}</a><a href="${x.url('/tours')}?days=mid">${x.t('mid')}</a><a href="${x.url('/tours')}?days=long">${x.t('long')}</a>
</div></div></section>
<section class="sec wrap"><div class="head"><h2>${x.t('popular')}</h2><p>${x.t('popularText')}</p></div>
  <div class="grid">${tours.slice(0, 6).map((t) => card(x, t)).join('')}</div>
  <p class="center"><a class="btn ghost" href="${x.url('/tours')}">${x.t('allTours')} (${tours.length})</a></p>
</section>
<section class="sec tint"><div class="wrap"><div class="head"><h2>${x.t('profileTitle')}</h2><p>${x.t('profileText')}</p></div>
  ${profile(x)}<p class="fine">${x.t('profileNote')}</p>${trans ? `<p><a class="link" href="${x.url(`/tours/${trans.slug}`)}">${x.t('profileLink')}</a></p>` : ''}
</div></section>
<section class="sec wrap"><div class="head"><h2>${x.t('stepsTitle')}</h2></div>
  <ol class="steps">${UI.steps.map((s) => `<li><h3>${s[x.i][0]}</h3><p>${s[x.i][1]}</p></li>`).join('')}</ol>
</section>
${reviews.length ? `<section class="sec tint"><div class="wrap"><div class="head"><h2>${x.t('reviewsTitle')}</h2></div><div class="grid">${reviews.slice(0, 3).map((r) => `<figure class="review"><blockquote>${esc(r.quote || r.text || r.content)}</blockquote><figcaption>${esc([r.name, r.country || r.location].filter(Boolean).join(', '))}</figcaption></figure>`).join('')}</div></div></section>` : ''}
<section class="sec wrap"><div class="head"><h2>${x.t('servicesTitle')}</h2></div>${serviceCards(x)}</section>
${GUIDE_LANGS.includes(x.lang) ? `<section class="sec tint"><div class="wrap"><div class="head"><h2>${x.t('guides')}</h2></div>${guideCards(x)}</div></section>
` : ''}<section class="sec wrap narrow"><div class="head"><h2>${x.t('faqTitle')}</h2></div>${faqList(faqs.slice(0, 5))}<p><a class="link" href="${x.url('/faq')}">${x.t('allFaq')}</a></p></section>
${requestSection(x, { tours })}`;
  return layout(x, {
    path: '/', title, description, body,
    ld: [agencyLd(x), { '@context': 'https://schema.org', '@type': 'WebSite', name: 'TajDiscovery', url: `${SITE_URL}/` }],
    preload: `<link rel="preload" as="image" imagesrcset="${HERO.srcset}" imagesizes="100vw" fetchpriority="high">`,
  });
}

function tourList(x, { tours, all, days, country, path, title, text, noindex }) {
  const bc = crumbs(x, country && path !== '/tours' ? [[x.t('tours'), '/tours'], [title, path]] : [[x.t('tours'), '/tours']]);
  const opt = (v, label, cur) => `<option value="${v}"${v === cur ? ' selected' : ''}>${esc(label)}</option>`;
  const body = `<section class="page wrap">${bc.html}<h1>${title}</h1><p class="lead">${text}</p>
  <form class="filters" action="${x.url('/tours')}" method="get">
    <label>${x.t('length')}<select name="days">${opt('', x.t('any'), days)}${['short', 'mid', 'long'].map((d) => opt(d, x.t(d), days)).join('')}</select></label>
    <label>${x.t('country')}<select name="country">${opt('', x.t('any'), country)}${Object.entries(COUNTRIES).map(([k, c]) => opt(k, x.pick(c.name), country)).join('')}</select></label>
    <noscript><button class="btn small">OK</button></noscript>
  </form>
  ${tours.length ? `<div class="grid">${tours.map((t) => card(x, t, 'h2')).join('')}</div>` : `<p class="empty">${x.t('noTours')} <a class="link" href="${x.url('/tours')}">${x.t('reset')}</a></p>`}
</section>${requestSection(x, { tours: all })}`;
  return layout(x, {
    path, title: `${title} | TajDiscovery`, description: cut(text, 158), body, noindex,
    ld: [bc.ld, { '@context': 'https://schema.org', '@type': 'ItemList', itemListElement: tours.map((t, k) => ({ '@type': 'ListItem', position: k + 1, name: t.name, url: SITE_URL + x.url(`/tours/${t.slug}`) })) }],
  });
}

function tourPage(x, tour, others) {
  const path = `/tours/${tour.slug}`;
  const bc = crumbs(x, [[x.t('tours'), '/tours'], [tour.name, path]]);
  const waText = `${x.t('waHello')}: ${tour.name}`;
  const foreign = x.lang !== 'en';
  const en = foreign ? ' lang="en"' : '';
  const suffix = tour.days ? `, ${tour.days} ${x.t('days')}` : '';
  const list = (items, cls) => `<ul class="${cls}"${en}>${items.map((i) => `<li>${esc(i)}</li>`).join('')}</ul>`;
  const body = `<article class="page wrap">${bc.html}
  <h1>${esc(tour.name)}</h1>
  <p class="facts">${[tour.place, ...facts(x, tour)].filter(Boolean).map((f) => `<span>${esc(f)}</span>`).join('')}</p>
  <div class="tour-photo">${img(tour.photo, { alt: `${tour.name}, ${tour.place}`, eager: true, sizes: '(min-width:1180px) 1120px, 100vw' })}</div>
  <div class="tour">
    <div class="tour-main">
      <section><h2>${x.t('overview')}</h2><div class="prose">${paras(tour.description)}</div></section>
      ${tour.highlights.length ? `<section><h2>${x.t('highlights')}</h2>${list(tour.highlights, 'pills')}</section>` : ''}
      ${tour.itinerary.length ? `<section><h2>${x.t('dayPlan')}</h2>${foreign ? `<p class="note">${x.t('planEnglish')}</p>` : ''}
        <div class="days"${en}>${tour.itinerary.map((d, k) => `<details${k === 0 ? ' open' : ''}><summary><b lang="${x.lang}">${x.t('day')} ${d.n}</b><span>${esc(d.title)}</span></summary><div>${paras(d.text)}${d.stay ? `<p class="stay"><span lang="${x.lang}">${x.t('overnight')}:</span> ${esc(d.stay)}</p>` : ''}</div></details>`).join('')}</div>
        ${tour.partial ? `<p class="note">${x.t('planPartial')}</p>` : ''}</section>` : `<p class="note">${x.t('planPartial')}</p>`}
      ${tour.included.length || tour.excluded.length ? `<section class="inc"><div><h2>${x.t('included')}</h2>${list(tour.included, 'yes')}</div><div><h2>${x.t('notIncluded')}</h2>${list(tour.excluded, 'no')}</div></section>` : ''}
      ${tour.gallery.length ? `<section><h2>${x.t('photos')}</h2><div class="gallery">${tour.gallery.map((p, k) => img(p, { alt: p.caption || `${tour.name}, ${x.t('photos').toLowerCase()} ${k + 1}`, sizes: '(min-width:900px) 360px, 50vw' })).join('')}</div></section>` : ''}
      ${tour.faqs.length ? `<section${en}><h2 lang="${x.lang}">${x.t('faqTitle')}</h2>${faqList(tour.faqs)}</section>` : ''}
    </div>
    <aside class="side" id="request"><div class="panel"><h2>${x.t('formTitle')}</h2><p class="fine">${x.t('priceNote')}. ${x.t('formText')}</p>${form(x, { subject: tour.englishName })}<a class="btn wa wide" href="${esc(x.wa(waText))}" rel="noopener">${x.t('whatsapp')}</a></div></aside>
  </div>
</article>
<section class="sec tint"><div class="wrap"><div class="head"><h2>${x.t('similar')}</h2></div><div class="grid">${others.map((t) => card(x, t)).join('')}</div></div></section>`;
  const [seoTitle, seoText] = TOUR_SEO[tour.id]?.[x.i] || [];
  return layout(x, {
    path, title: `${cut((seoTitle || tour.name) + suffix, 58)} | TajDiscovery`, description: seoText || cut(tour.description.length < 110 ? [tour.description, tour.place, ...facts(x, tour)].join(' ').trim() : tour.description, 158), body, image: tour.photo?.src, waText,
    ld: [bc.ld, {
      '@context': 'https://schema.org', '@type': 'TouristTrip', name: tour.name, description: cut(tour.description, 500), url: SITE_URL + x.url(path),
      ...(tour.photo ? { image: new URL(tour.photo.src, SITE_URL).href } : {}),
      ...(tour.itinerary.length ? { itinerary: { '@type': 'ItemList', itemListElement: tour.itinerary.map((d, k) => ({ '@type': 'ListItem', position: k + 1, name: d.title })) } } : {}),
      provider: { '@id': `${SITE_URL}/#agency`, '@type': 'TravelAgency', name: 'TajDiscovery', url: `${SITE_URL}/` },
    }],
  });
}

const guideCards = (x, skip) => `<ul class="services">${Object.entries(GUIDES).filter(([slug]) => slug !== skip).map(([slug, g]) => `<li><a href="${x.url(`/guides/${slug}`)}">${g.title[x.i]}</a><p>${g.lead[x.i]}</p></li>`).join('')}</ul>`;

function guideList(x, tours) {
  const bc = crumbs(x, [[x.t('guides'), '/guides']]);
  return layout(x, { path: '/guides', only: GUIDE_LANGS, title: `${x.t('guides')}: ${x.pick(COUNTRIES.tajikistan.name)} | TajDiscovery`, description: x.t('guidesText'), ld: [bc.ld],
    body: `<section class="page wrap">${bc.html}<h1>${x.t('guides')}</h1><p class="lead">${x.t('guidesText')}</p>${guideCards(x)}</section>${requestSection(x, { tours })}` });
}

function guidePage(x, slug, tours) {
  const g = GUIDES[slug], i = x.i, path = `/guides/${slug}`;
  const bc = crumbs(x, [[x.t('guides'), '/guides'], [g.title[i], path]]);
  const link = (s) => s.replace(/\[\[([^|\]]+)\|([^\]]+)\]\]/g, (_, to, label) => (to.startsWith('http') ? `<a href="${to}" rel="noopener">${label}</a>` : `<a href="${x.url(to)}">${label}</a>`));
  const part = (s) => `<section><h2>${s.h[i]}</h2>${(s.p?.[i] || []).map((p) => `<p>${link(p)}</p>`).join('')}${s.ul ? `<ul>${s.ul[i].map((l) => `<li>${link(l)}</li>`).join('')}</ul>` : ''}${s.rows ? `<dl class="months">${s.rows[i].map(([a, b]) => `<div><dt>${a}</dt><dd>${b}</dd></div>`).join('')}</dl>` : ''}</section>`;
  const fit = g.tours.map((id) => tours.find((t) => t.id === id)).filter(Boolean);
  const [title, description] = g.seo[i];
  return layout(x, {
    path, only: GUIDE_LANGS, title: `${title} | TajDiscovery`, description,
    ld: [bc.ld, { '@context': 'https://schema.org', '@type': 'Article', headline: g.title[i], description, inLanguage: x.lang, datePublished: g.date, dateModified: g.date, image: `${SITE_URL}/img/og.jpg`, mainEntityOfPage: SITE_URL + x.url(path), author: { '@type': 'Organization', name: 'TajDiscovery', url: `${SITE_URL}/` }, publisher: { '@type': 'Organization', name: 'TajDiscovery', url: `${SITE_URL}/` } }],
    body: `<article class="page wrap guide">${bc.html}<h1>${g.title[i]}</h1><p class="lead">${g.lead[i]}</p>${g.checked ? `<p class="note">${x.t('checked').replace('{d}', CHECKED[i])}</p>` : ''}${g.profile ? profile(x) : ''}${g.parts.map(part).join('')}</article>
${fit.length ? `<section class="sec tint"><div class="wrap"><div class="head"><h2>${x.t('guideTours')}</h2></div><div class="grid">${fit.map((t) => card(x, t)).join('')}</div></div></section>` : ''}
<section class="sec wrap"><div class="head"><h2>${x.t('guides')}</h2></div>${guideCards(x, slug)}</section>${requestSection(x, { tours })}`,
  });
}

function services(x, tours) {
  const bc = crumbs(x, [[x.t('services'), '/services']]);
  const text = Object.values(SERVICES).slice(0, 4).map((s) => x.pick(s.short)).join(' ');
  return layout(x, { path: '/services', title: `${x.t('services')}: ${x.t('footer')} | TajDiscovery`, description: cut(text, 158), ld: [bc.ld],
    body: `<section class="page wrap">${bc.html}<h1>${x.t('services')}</h1>${serviceCards(x)}</section>${requestSection(x, { tours })}` });
}

function servicePage(x, slug) {
  const s = SERVICES[slug];
  const name = x.pick(s.name), path = `/services/${slug}`;
  const bc = crumbs(x, [[x.t('services'), '/services'], [name, path]]);
  const waText = `${x.t('waHello')}: ${name}`;
  return layout(x, {
    path, title: `${name}: ${x.pick(COUNTRIES.tajikistan.name)} | TajDiscovery`, description: cut(`${x.pick(s.short)} ${x.pick(s.body)}`, 158), waText,
    ld: [bc.ld, { '@context': 'https://schema.org', '@type': 'Service', name, description: x.pick(s.short), areaServed: 'Tajikistan', provider: { '@type': 'TravelAgency', name: 'TajDiscovery', url: `${SITE_URL}/` } }],
    body: `<section class="page wrap narrow">${bc.html}<h1>${name}</h1><p class="lead">${x.pick(s.body)}</p><ul class="yes">${x.pick(s.bullets).map((b) => `<li>${b}</li>`).join('')}</ul></section>${requestSection(x, { subject: s.name[0], waText })}`,
  });
}

function faqPage(x, faqs, tours) {
  const [title, description] = SEO.faq[x.i];
  const bc = crumbs(x, [[x.t('faq'), '/faq']]);
  return layout(x, { path: '/faq', title, description,
    ld: [bc.ld, { '@context': 'https://schema.org', '@type': 'FAQPage', mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })) }],
    body: `<section class="page wrap narrow">${bc.html}<h1>${x.t('faqTitle')}</h1>${faqList(faqs)}</section>${requestSection(x, { tours })}` });
}

function about(x, tours) {
  const bc = crumbs(x, [[x.t('about'), '/about']]);
  return layout(x, { path: '/about', title: `${x.t('aboutTitle')} | TajDiscovery`, description: cut(x.t('aboutText'), 158), ld: [bc.ld, agencyLd(x)],
    body: `<section class="page wrap">${bc.html}<div class="split"><div><h1>${x.t('aboutTitle')}</h1><p class="lead">${x.t('aboutText')}</p><p><a class="btn ghost" href="${x.url('/tours')}">${x.t('allTours')}</a></p></div>${img(ABOUT, { alt: x.pick(COUNTRIES.tajikistan.name), sizes: '(min-width:900px) 50vw, 100vw' })}</div></section>${requestSection(x, { tours })}` });
}

function contact(x, tours, extra = {}) {
  const bc = crumbs(x, [[x.t('contact'), '/contact']]);
  return layout(x, { path: '/contact', title: `${x.t('contactTitle')}: ${x.t('footer')} | TajDiscovery`, description: cut(`${x.t('formText')} ${x.c.phone || ''}, ${x.c.address || ''}`, 158), ld: [bc.ld, agencyLd(x)],
    body: `<section class="page wrap tight">${bc.html}<h1>${x.t('contactTitle')}</h1></section>${requestSection(x, { tours, ...extra })}` });
}

function message(x, { title, text, path }) {
  return layout(x, { path, title: `${title} | TajDiscovery`, description: text, noindex: true, bar: false,
    body: `<section class="page wrap narrow message"><h1>${title}</h1><p class="lead">${text}</p><div class="acts"><a class="btn" href="${x.url('/tours')}">${x.t('allTours')}</a><a class="btn wa" href="${esc(x.wa(x.t('waHello')))}" rel="noopener">${x.t('whatsapp')}</a></div><span id="request"></span></section>` });
}

module.exports = { SITE_URL, context, home, tourList, tourPage, services, servicePage, faqPage, about, contact, message, guideList, guidePage };
