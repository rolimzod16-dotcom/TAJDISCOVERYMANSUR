const crypto = require('crypto');

const COOKIE = 'td_admin';
const MAX_AGE = 12 * 60 * 60;
const isProd = () => Boolean(process.env.VERCEL) || process.env.NODE_ENV === 'production';

/** In production the password must come from the environment: the old default was committed to git. */
function password() {
  return process.env.ADMIN_PASSWORD || (isProd() ? '' : 'dev');
}

const sign = (value) => crypto.createHmac('sha256', password()).update(value).digest('hex');
const hash = (value) => crypto.createHash('sha256').update(String(value)).digest();
const same = (a, b) => crypto.timingSafeEqual(hash(a), hash(b));

function isAdmin(req) {
  if (!password()) return false;
  const raw = (req.headers.cookie || '').split(/;\s*/).find((c) => c.startsWith(`${COOKIE}=`));
  if (!raw) return false;
  const [expires, mac] = raw.slice(COOKIE.length + 1).split('.');
  return Number(expires) > Date.now() && Boolean(mac) && same(mac, sign(expires));
}

const PUBLIC_POSTS = new Set(['/api/admin/verify', '/api/bookings', '/api/inquiries', '/api/inquiry']);
const PRIVATE_READS = /^\/api\/(bookings|inquiries|stats|testimonials\/all|settings\/notifications)(\/|$)/i;

/** Everything that changes data or shows customer details needs a signed-in admin. */
function guard(req, res, next) {
  const path = req.path.replace(/\/+$/, '').toLowerCase();
  if (!path.startsWith('/api/') || req.method === 'OPTIONS') return next();
  const reading = req.method === 'GET' || req.method === 'HEAD';
  const open = reading ? !PRIVATE_READS.test(path) : req.method === 'POST' && PUBLIC_POSTS.has(path);
  if (open || isAdmin(req)) return next();
  res.status(401).json({ error: 'Please sign in to the admin panel again.' });
}

function verify(req, res) {
  if (!password()) return res.status(503).json({ valid: false, error: 'ADMIN_PASSWORD is not set' });
  if (!same(req.body?.password ?? '', password())) return res.status(401).json({ valid: false });
  const expires = String(Date.now() + MAX_AGE * 1000);
  res.setHeader(
    'Set-Cookie',
    `${COOKIE}=${expires}.${sign(expires)}; Path=/; HttpOnly; SameSite=Strict; Max-Age=${MAX_AGE}${isProd() ? '; Secure' : ''}`
  );
  res.json({ valid: true });
}

module.exports = { guard, verify, isAdmin };
