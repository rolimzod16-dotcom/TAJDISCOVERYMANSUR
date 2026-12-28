require('dotenv').config();
const path = require('path');
const express = require('express');
const { initSchema, usePostgres } = require('./pg');
const { seedPostgresIfEmpty } = require('./db');
const app = require('./app');

const PORT = process.env.PORT || 3000;
const PUBLIC_DIR = path.join(__dirname, '..', 'public');

async function start() {
  if (usePostgres()) {
    await initSchema();
    await seedPostgresIfEmpty();
    console.log('Database: PostgreSQL');
  } else {
    console.log('Database: local JSON (data/db.json)');
  }

  const web = express();
  web.use(express.static(PUBLIC_DIR, { index: false }));
  web.get(/^\/admin(\/.*)?$/, (_req, res) => res.sendFile(path.join(PUBLIC_DIR, 'admin.html')));
  web.use(app);

  web.listen(PORT, () => {
    console.log(`TajDiscovery running at http://localhost:${PORT}`);
  });
}

start().catch((err) => {
  console.error('Failed to start server:', err);
  process.exit(1);
});