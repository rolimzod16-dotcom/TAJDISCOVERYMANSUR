const { test } = require('node:test');
const assert = require('node:assert/strict');
const { notifyLead } = require('../server/notify');

test('leads go to TELEGRAM_CHAT_ID, else to stored recipients', async (t) => {
  const sent = [];
  t.mock.method(globalThis, 'fetch', async (_url, o) => { sent.push(JSON.parse(o.body).chat_id); return { ok: true }; });
  process.env.TELEGRAM_BOT_TOKEN = 'test';
  const db = { settings: { notifications: { recipients: ['1'] } } }, lead = { tourName: 'T', name: 'N' };
  delete process.env.TELEGRAM_CHAT_ID;
  await notifyLead(db, lead);
  process.env.TELEGRAM_CHAT_ID = '2, 3';
  await notifyLead(db, lead);
  assert.deepEqual(sent, ['1', '2', '3']);
});
