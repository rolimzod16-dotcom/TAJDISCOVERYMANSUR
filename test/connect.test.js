const { test } = require('node:test');
const assert = require('node:assert/strict');
const http = require('node:http');

test('a dropped database connection does not break later requests', async () => {
  const pg = require('../server/pg'), db = require('../server/db');
  let calls = 0, failures = 1;
  pg.usePostgres = () => true;
  pg.initSchema = async () => { calls++; if (failures-- > 0) throw new Error('ECONNRESET'); };
  db.seedPostgresIfEmpty = async () => false;
  const server = http.createServer(require('../api/index.js'));
  await new Promise((ok) => server.listen(0, ok));
  const status = async () => (await fetch(`http://localhost:${server.address().port}/api/bookings`)).status;
  try {
    failures = 2;
    assert.equal(await status(), 503);
    assert.equal(calls, 2);
    failures = 1;
    assert.equal(await status(), 401);
    assert.equal(calls, 4);
    assert.equal(await status(), 401);
    assert.equal(calls, 4);
  } finally { server.close(); }
});
