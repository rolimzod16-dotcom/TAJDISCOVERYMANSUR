const { test, before, after } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('fs'), os = require('os'), path = require('path');

const file = path.join(os.tmpdir(), `tajdiscovery-test-${process.pid}.json`);
fs.copyFileSync(process.env.TEST_DB || path.join(__dirname, '..', 'data', 'db.json'), file);
process.env.DB_FILE = file;
process.env.ADMIN_PASSWORD = 'test-password';
delete process.env.DATABASE_URL; delete process.env.TELEGRAM_BOT_TOKEN;
const app = require('../server/app');

let server, base;
before(() => new Promise((ok) => { server = app.listen(0, () => { base = `http://localhost:${server.address().port}`; ok(); }); }));
after(() => { server.close(); fs.unlinkSync(file); });
const get = (p, o) => fetch(base + p, { redirect: 'manual', ...o });
const post = (p, body, headers) => get(p, { method: 'POST', headers: { 'Content-Type': 'application/json', ...headers }, body: JSON.stringify(body) });

test('private data and changes need sign-in', async () => {
  for (const p of ['/api/bookings', '/api/Bookings/', '/api/bookings/13', '/api/stats', '/api/settings/notifications']) assert.equal((await get(p)).status, 401, p);
  assert.equal((await get('/api/tours/11', { method: 'DELETE' })).status, 401);
  assert.equal((await post('/api/tours', { name: 'x' })).status, 401);
  assert.equal((await post('/api/storage/upload', {})).status, 401);
  assert.equal((await (await get('/api/settings')).json()).notifications, undefined);
  assert.equal((await get('/api/bookings', { headers: { cookie: 'td_admin=9999999999999.bad' } })).status, 401);
});

test('admin can sign in and work', async () => {
  assert.equal((await post('/api/admin/verify', { password: 'wrong' })).status, 401);
  assert.equal((await post('/api/admin/verify', {})).status, 401);
  const res = await post('/api/admin/verify', { password: 'test-password' });
  const cookie = res.headers.get('set-cookie').split(';')[0];
  assert.equal((await get('/api/bookings', { headers: { cookie } })).status, 200);
  assert.ok((await (await get('/api/settings', { headers: { cookie } })).json()).notifications);
});

test('request form saves a lead and rejects bad ones', async () => {
  assert.equal((await post('/api/inquiry', { name: 'A', contact: 'nope' })).status, 400);
  assert.equal((await post('/api/inquiry', { name: '', contact: 'a@b.co' })).status, 400);
  assert.equal((await post('/api/inquiry', { name: 'Bot', contact: 'a@b.co', website: 'x' })).status, 201);
  assert.equal((await post('/api/inquiry', { name: 'Test', contact: '+992 90 000 00 00', lang: 'ru', tourName: 'T' })).status, 201);
  const plain = await get('/api/inquiry', { method: 'POST', body: new URLSearchParams({ name: 'NoJs', contact: 'a@b.co' }) });
  assert.equal(plain.status, 303);
  const saved = JSON.parse(fs.readFileSync(file)).bookings;
  assert.equal(saved.find((b) => b.name === 'Test').status, 'new');
  const names = saved.map((b) => b.name);
  assert.ok(names.includes('Test') && names.includes('NoJs') && !names.includes('Bot'));
});

test('old addresses redirect, unknown ones are 404', async () => {
  const to = async (p) => { const r = await get(p); return [r.status, r.headers.get('location')]; };
  assert.deepEqual(await to('/tours/11'), [301, '/tours/trans-pamir-osh-to-dushanbe']);
  assert.deepEqual(await to('/ru/tours/20'), [301, '/ru/tours/khatlon-and-sughd']);
  assert.deepEqual(await to('/faq?lang=ru'), [301, '/ru/faq']);
  assert.deepEqual(await to('/?lang=en'), [301, '/']);
  assert.deepEqual(await to('//evil.example/'), [404, null]);
  for (const p of ['/nope', '/tours/nope', '/ru/nope', '/services/constructor']) assert.equal((await get(p)).status, 404, p);
});

test('SEO settings from the admin change the page, and an edit replaces the entry', async () => {
  assert.equal((await post('/api/page-seo', { pagePath: '/faq', title: 'x' })).status, 401);
  const signIn = await post('/api/admin/verify', { password: 'test-password' });
  const cookie = signIn.headers.get('set-cookie').split(';')[0];
  const save = async (body) => { const r = await post('/api/page-seo', body, { cookie }); return [r.status, await r.json()]; };
  const list = async () => (await (await get('/api/page-seo')).json());
  const html = async (p) => (await get(p)).text();
  const before = await html('/faq'), ruBefore = await html('/ru/faq'), start = (await list()).length;
  assert.equal((await save({ pagePath: ' ', title: 'x' }))[0], 400);

  const [, first] = await save({ pagePath: 'https://www.tajdiscovery.com/faq/', title: 'Old', description: '', ogImage: 'http://[bad' });
  await save({ pagePath: '/faq', title: 'My <b> title', description: '', ogImage: 'javascript:alert(1)', keywords: 'a, "b"' });
  assert.equal((await list()).length, start + 1);
  const faq = await html('/faq'), pickDesc = (h) => h.match(/name="description" content="(.*?)"/)[1];
  assert.match(faq, /<title>My &lt;b&gt; title<\/title>/);
  assert.match(faq, /name="keywords" content="a, &quot;b&quot;"/);
  assert.equal(pickDesc(faq), pickDesc(before));
  assert.match(faq, /og:image" content="https:\/\/www\.tajdiscovery\.com\/img\/og\.jpg"/);
  assert.equal(await html('/ru/faq'), ruBefore);

  await save({ pagePath: '/ru', title: 'Моя главная', description: 'Описание', ogImage: '/img/x.jpg' });
  assert.match(await html('/ru'), /<title>Моя главная<[^]*og:image" content="https:\/\/www\.tajdiscovery\.com\/img\/x\.jpg"/);
  assert.doesNotMatch(await html('/'), /Моя главная/);

  await save({ pagePath: '/tours/*', title: 'All tours' });
  await save({ pagePath: '/tours/khatlon-and-sughd', title: 'Khatlon' });
  assert.match(await html('/tours/khatlon-and-sughd'), /<title>Khatlon</);
  assert.match(await html('/tours/trans-pamir-osh-to-dushanbe'), /<title>All tours</);
  assert.doesNotMatch(await html('/tours'), /<title>All tours</);

  for (const e of await list()) assert.equal((await get(`/api/page-seo/${e.id}`, { method: 'DELETE', headers: { cookie } })).status, 200);
  assert.equal(await html('/faq'), before);
  assert.ok(first.id);
});

test('every page in the sitemap is complete', async () => {
  const xml = await (await get('/sitemap.xml')).text();
  const paths = [...xml.matchAll(/<loc>https:\/\/www\.tajdiscovery\.com([^<]*)</g)].map((m) => m[1] || '/');
  assert.ok(paths.length > 60);
  const titles = new Map(), problems = [];
  await Promise.all(paths.map(async (p) => {
    const r = await get(p), html = await r.text();
    const title = html.match(/<title>(.*?)<\/title>/)?.[1], desc = html.match(/name="description" content="(.*?)"/)?.[1] || '';
    if (r.status !== 200) problems.push(`${p} status ${r.status}`);
    if ((html.match(/<h1/g) || []).length !== 1) problems.push(`${p} h1`);
    if (!html.includes(`rel="canonical" href="https://www.tajdiscovery.com${p}"`)) problems.push(`${p} canonical`);
    if (desc.length < 60 || desc.length > 175) problems.push(`${p} description ${desc.length}`);
    if (titles.has(title)) problems.push(`${p} same title as ${titles.get(title)}`);
    titles.set(title, p);
    if (/undefined|\[object|NaN|asdf/.test(html)) problems.push(`${p} broken text`);
    for (const m of html.matchAll(/ld\+json">(.*?)<\/script>/g)) JSON.parse(m[1]);
    for (const m of html.matchAll(/\/img\/[\w-]+\.(?:webp|jpg)/g)) if (!fs.existsSync(path.join(__dirname, '..', 'public', m[0]))) problems.push(`${p} missing ${m[0]}`);
  }));
  assert.deepEqual(problems, []);
});
