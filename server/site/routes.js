const express = require('express');
const { readDb, writeDb, nextId } = require('../db');
const { notifyLead } = require('../notify');
const { listTours, findTour, clean } = require('./catalog');
const { LANGS, COUNTRIES, SERVICES } = require('./content');
const view = require('./render');
const { GUIDES, GUIDE_LANGS } = require('./guides');

const router = express.Router();
const LENGTHS = { short: (d) => d <= 7, mid: (d) => d >= 8 && d <= 10, long: (d) => d >= 11 };

const { FAQ } = require('./faq');

const wrap = (fn) => (req, res, next) => Promise.resolve(fn(req, res, next)).catch(next);
const one = (v) => (typeof v === 'string' ? v : '');

function page(path, handler) {
  router.get(path === '/' ? '/:lang(ru|tg)?' : `/:lang(ru|tg)?${path}`, wrap(async (req, res, next) => {
    // Trailing slashes and the old ?lang= addresses move to one permanent address.
    const old = one(req.query.lang).toLowerCase();
    if ((req.path.length > 1 && req.path.endsWith('/')) || LANGS.includes(old)) {
      const bare = req.path.replace(/^\/(ru|tg)(?=\/|$)/, '').replace(/\/+$/, '');
      const lang = LANGS.includes(old) ? old : req.params.lang || 'en';
      return res.redirect(301, (lang === 'en' ? '' : `/${lang}`) + bare || '/');
    }
    const db = await readDb();
    const x = view.context(req.params.lang || 'en', db);
    const html = await handler({ req, res, db, x, tours: listTours(db, x.lang) });
    if (html == null) return res.headersSent ? undefined : next();
    res.set('Cache-Control', 'public, max-age=0, s-maxage=300, stale-while-revalidate=86400').type('html').send(html);
  }));
}

page('/', ({ db, x, tours }) => view.home(x, { tours, faqs: FAQ[x.i], reviews: (db.testimonials || []).filter((r) => r.active !== false && (r.quote || r.text || r.content)) }));

page('/tours', ({ req, x, tours }) => {
  const days = LENGTHS[one(req.query.days)] ? req.query.days : '';
  const country = COUNTRIES[one(req.query.country)] ? req.query.country : '';
  const match = tours.filter((t) => (!days || (t.days && LENGTHS[days](t.days))) && (!country || t.countries.includes(country)));
  return view.tourList(x, { tours: match, all: tours, days, country, path: '/tours', title: x.t('toursTitle'), text: x.t('toursText'), noindex: Boolean(days || country) });
});

page('/tours/:slug', ({ req, res, db, x, tours }) => {
  const tour = findTour(db, req.params.slug, x.lang);
  if (!tour) return null;
  if (tour.redirect) { res.redirect(301, x.url(`/tours/${tour.redirect}`)); return null; }
  return view.tourPage(x, tour, tours.filter((t) => t.id !== tour.id).slice(0, 3));
});

page('/destinations/:slug', ({ req, res, x, tours }) => {
  const slug = req.params.slug;
  if (!Object.hasOwn(COUNTRIES, slug)) {
    if (['kazakhstan', 'china', 'pakistan', 'afghanistan'].includes(slug)) res.redirect(302, x.url('/tours'));
    return null;
  }
  const c = COUNTRIES[slug];
  return view.tourList(x, { tours: tours.filter((t) => t.countries.includes(slug)), all: tours, days: '', country: slug, path: `/destinations/${slug}`, title: x.pick(c.title), text: x.pick(c.text) });
});

page('/services', ({ x, tours }) => view.services(x, tours));
page('/services/:slug', ({ req, x }) => (Object.hasOwn(SERVICES, req.params.slug) ? view.servicePage(x, req.params.slug) : null));
page('/faq', ({ x, tours }) => view.faqPage(x, FAQ[x.i], tours));
page('/guides', ({ res, x, tours }) => (GUIDE_LANGS.includes(x.lang) ? view.guideList(x, tours) : void res.redirect(302, '/ru/guides')));
page('/guides/:slug', ({ req, res, x, tours }) => {
  const slug = req.params.slug;
  if (!Object.hasOwn(GUIDES, slug)) return null;
  if (!GUIDE_LANGS.includes(x.lang)) { res.redirect(302, `/ru/guides/${slug}`); return null; }
  return view.guidePage(x, slug, tours);
});
page('/about', ({ x, tours }) => view.about(x, tours));
page('/contact', ({ x, tours }) => view.contact(x, tours));
page('/thanks', ({ x }) => view.message(x, { title: x.t('thanksTitle'), text: x.t('thanksText'), path: '/thanks' }));

/** One request form for the whole site. Saved as a booking so it shows up in the admin panel. */
router.post('/api/inquiry', express.urlencoded({ extended: false, limit: '20kb' }), wrap(async (req, res) => {
  const b = req.body || {};
  const lang = LANGS.includes(b.lang) ? b.lang : 'en';
  const json = req.is('json');
  const db = await readDb();
  const x = view.context(lang, db);
  const done = () => (json ? res.status(201).json({ ok: true, next: x.url('/thanks') }) : res.redirect(303, x.url('/thanks')));
  if (b.website) return done(); // hidden field: only bots fill it in

  const field = (k, n) => clean(typeof b[k] === 'string' || typeof b[k] === 'number' ? b[k] : '').slice(0, n);
  const name = field('name', 100), contact = field('contact', 120);
  const email = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(contact) ? contact : '';
  const phone = !email && /^[+\d][\d\s().-]*$/.test(contact) && contact.replace(/\D/g, '').length >= 9 ? contact : '';
  const error = !name ? x.t('fErrName') : !email && !phone ? x.t('fErrContact') : '';
  if (error) {
    if (json) return res.status(400).json({ error });
    return res.status(400).send(view.contact(x, listTours(db, lang), { error, values: b, selected: field('tourName', 200) }));
  }
  const lead = {
    name, email, phone,
    tourName: field('tourName', 200) || 'Help me choose',
    travelers: Math.min(50, Math.max(1, parseInt(b.travelers, 10) || 1)),
    travelDates: field('travelDates', 60),
    message: String(b.message || '').trim().slice(0, 2000),
    language: lang,
    status: 'new',
    createdAt: new Date().toISOString(),
  };
  const booking = { ...lead, id: await nextId(db, 'booking') };
  db.bookings = [...(db.bookings || []), booking];
  await writeDb(db);
  await notifyLead(db, booking);
  done();
}));

router.get('/sitemap.xml', wrap(async (_req, res) => {
  const tours = listTours(await readDb(), 'en');
  const paths = ['/', '/tours', ...tours.map((t) => `/tours/${t.slug}`), ...Object.keys(COUNTRIES).map((c) => `/destinations/${c}`), '/services', ...Object.keys(SERVICES).map((s) => `/services/${s}`), '/guides', ...Object.keys(GUIDES).map((g) => `/guides/${g}`), '/faq', '/about', '/contact'];
  const loc = (l, p) => view.SITE_URL + (l === 'en' ? p : `/${l}${p === '/' ? '' : p}`);
  const langsOf = (p) => (p.startsWith('/guides') ? GUIDE_LANGS : LANGS);
  const alt = (p) => langsOf(p).map((l) => `<xhtml:link rel="alternate" hreflang="${l}" href="${loc(l, p)}"/>`).join('');
  res.set('Cache-Control', 'public, s-maxage=3600').type('application/xml').send(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n${paths.flatMap((p) => langsOf(p).map((l) => `<url><loc>${loc(l, p)}</loc>${alt(p)}</url>`)).join('\n')}\n</urlset>\n`
  );
}));

// Proves to Bing and Yandex that a page list sent through indexnow.org comes from this site. Public by design.
router.get('/521e0da5a61b7e62f9b1975fccbdde67.txt', (_req, res) => res.type('text/plain').send('521e0da5a61b7e62f9b1975fccbdde67'));

router.get('/robots.txt', (_req, res) => {
  const live = !process.env.VERCEL_ENV || process.env.VERCEL_ENV === 'production';
  res.type('text/plain').send(live ? `User-agent: *\nDisallow: /admin\n\nSitemap: ${view.SITE_URL}/sitemap.xml\n` : 'User-agent: *\nDisallow: /\n');
});

router.use(wrap(async (req, res) => {
  if (req.path.startsWith('/api/')) return res.status(404).json({ error: 'Not found' });
  const x = view.context((req.path.match(/^\/(ru|tg)(\/|$)/) || [])[1] || 'en', await readDb());
  res.status(404).send(view.message(x, { title: x.t('notFound'), text: x.t('notFoundText'), path: '/404' }));
}));

module.exports = router;
