const { LANGS, TOUR_FIXES, FEATURED } = require('./content');
const photos = require('./images.json');

const clean = (s) => String(s ?? '').replace(/\s+/g, ' ').trim();
const byOrder = (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0) || a.id - b.id;

function slugify(text) {
  return clean(text).toLowerCase().normalize('NFKD').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '').slice(0, 60);
}

/** Photo details from any stored path. Files that turned out not to be images return null. */
function photo(url) {
  if (!url) return null;
  const key = (String(url).match(/[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}/i) || [])[0];
  if (key && photos[key]) {
    const p = photos[key];
    return { w: p.w, h: p.h, src: `/img/${key}-${p.widths[p.widths.length - 1]}.webp`, srcset: p.widths.map((w) => `/img/${key}-${w}.webp ${w}w`).join(', ') };
  }
  if (BROKEN.has(key)) return null;
  const src = String(url).startsWith('/objects/') ? `/api/storage${url}` : String(url);
  return { src };
}
// These uploads were saved as web pages instead of pictures.
const BROKEN = new Set(['116e9cda-8261-4ffc-b3b4-4d411af97d91', '744e07ca-bd3d-4c04-846d-8080dc6f9e5a', '9babf215-d450-4e7f-ab7f-d966ae715671', 'a52198d4-3d74-4106-8133-3ce3dd0eb2e8']);

function applyFixes(tour) {
  const rule = TOUR_FIXES[tour.id];
  if (!rule?.fix) return tour;
  const out = { ...tour };
  for (const [field, [stored, better]] of Object.entries(rule.fix)) {
    const value = tour[field] ?? null;
    if (stored instanceof RegExp ? stored.test(value || '') : value === stored) out[field] = better;
  }
  return out;
}

function toView(raw, lang) {
  const tour = applyFixes(raw);
  const tr = lang === 'en' ? {} : { ...TOUR_FIXES[tour.id]?.tr?.[lang], ...raw.translations?.[lang] };
  const noYears = (s) => clean(s).replace(/\s*20\d\d\s*[-–]\s*20\d\d$/, '');
  return {
    id: tour.id,
    slug: TOUR_FIXES[tour.id]?.slug || `${slugify(tour.name) || 'tour'}-${tour.id}`,
    name: noYears(tr.name || tour.name),
    englishName: noYears(tour.name),
    description: String(tr.description || tour.description || '').trim(),
    place: clean(tr.location || tour.location).replace(/\.$/, ''),
    days: parseInt(tour.duration, 10) || null,
    difficulty: tour.difficulty || '',
    group: Number(tour.maxGroupSize) || null,
    highlights: String(tr.highlights || tour.highlights || '').split('|').map(clean).filter(Boolean),
    countries: tour.countries?.length ? tour.countries : ['tajikistan'],
    photo: photo(tour.imageUrl),
  };
}

const isDuplicate = (t) => TOUR_FIXES[t.id]?.duplicateOf && t.name === TOUR_FIXES[t.id].onlyIfName;

function listTours(db, lang) {
  const rank = (t) => { const i = FEATURED.indexOf(t.id); return i < 0 ? 99 : i; };
  return db.tours.filter((t) => !isDuplicate(t)).map((t) => toView(t, lang)).sort((a, b) => rank(a) - rank(b) || a.id - b.id);
}

/** Finds a tour by its address. Old numeric addresses return the new slug to redirect to. */
function findTour(db, key, lang) {
  if (/^\d+$/.test(key)) {
    let raw = db.tours.find((t) => String(t.id) === key);
    if (raw && isDuplicate(raw)) raw = db.tours.find((t) => t.id === TOUR_FIXES[raw.id].duplicateOf);
    return raw ? { redirect: toView(raw, lang).slug } : null;
  }
  const tour = listTours(db, lang).find((t) => t.slug === key);
  if (!tour) return null;
  const own = (list) => (list || []).filter((x) => String(x.tourId) === String(tour.id));
  const days = own(db.itineraryDays)
    .sort((a, b) => a.dayNumber - b.dayNumber)
    .map((d) => ({ n: d.dayNumber, title: clean(d.title).replace(/^Days?\s*0?\d+\s*[:.–-]?\s*/i, ''), text: String(d.description || '').trim(), stay: clean(d.overnightStay).replace(/^—$/, ''), place: clean(d.subtitle) }));
  if (days.length === 1) days[0].n = 1;
  const seen = new Set([tour.photo?.src]);
  const gallery = own(db.tourImages).sort(byOrder).map((i) => ({ ...photo(i.imageUrl), caption: clean(i.caption) })).filter((p) => p.src && !seen.has(p.src) && seen.add(p.src));
  const inc = own(db.inclusions).sort(byOrder);
  return {
    ...tour,
    itinerary: days,
    partial: Boolean(tour.days && days.length < tour.days),
    gallery,
    included: inc.filter((i) => i.kind === 'included').map((i) => clean(i.text)),
    excluded: inc.filter((i) => i.kind === 'not_included').map((i) => clean(i.text)),
    faqs: own(db.faqs).sort(byOrder).map((f) => ({ q: clean(f.question), a: clean(f.answer) })),
  };
}

module.exports = { listTours, findTour, photo, clean, LANGS };
