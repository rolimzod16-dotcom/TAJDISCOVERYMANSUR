require('dotenv').config();
const pg = require('../server/pg');
const db = require('../server/db');
const app = require('../server/app');

const connect = () => pg.initSchema().then(() => db.seedPostgresIfEmpty());

let ready = null;
// The database host sometimes drops the first connection. Retry once, and never
// keep a failed attempt, or this instance would answer every request with an error.
function prepare() {
  if (!pg.usePostgres()) return Promise.resolve();
  if (!ready) {
    ready = connect().catch(connect);
    ready.catch(() => { ready = null; });
  }
  return ready;
}

module.exports = async (req, res) => {
  try {
    await prepare();
  } catch (err) {
    console.error('Database is unavailable:', err.message);
    res.statusCode = 503;
    res.setHeader('Retry-After', '5');
    return res.end('Service is temporarily unavailable. Please try again.');
  }
  return app(req, res);
};
