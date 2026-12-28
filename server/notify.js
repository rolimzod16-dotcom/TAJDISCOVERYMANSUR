/** Send a new request to Telegram. Needs TELEGRAM_BOT_TOKEN; recipients come from TELEGRAM_CHAT_ID (comma-separated) or, without it, stored settings. */
async function notifyLead(db, lead) {
  const token = process.env.TELEGRAM_BOT_TOKEN;
  const cfg = db.settings?.notifications || {};
  const fromEnv = (process.env.TELEGRAM_CHAT_ID || '').split(',').map((id) => id.trim()).filter(Boolean);
  const recipients = fromEnv.length ? fromEnv : cfg.recipients || [];
  if (!token || cfg.enableBooking === false || !recipients.length) return;
  const text = [
    `New request: ${lead.tourName}`,
    `Name: ${lead.name}`,
    lead.phone && `Phone / WhatsApp: ${lead.phone}`,
    lead.email && `Email: ${lead.email}`,
    lead.travelDates && `When: ${lead.travelDates}`,
    lead.travelers && `Travellers: ${lead.travelers}`,
    lead.message && `Message: ${lead.message}`,
  ].filter(Boolean).join('\n').slice(0, 3900);
  await Promise.allSettled(
    recipients.map((chat_id) =>
      fetch(`https://api.telegram.org/bot${token}/sendMessage`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ chat_id, text }),
        signal: AbortSignal.timeout(5000),
      }).then(async (r) => {
        if (!r.ok) console.error('Telegram notification failed:', r.status, (await r.json().catch(() => ({}))).description || '');
      })
    )
  );
}

module.exports = { notifyLead };
