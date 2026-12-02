'use strict';

require('./config'); // Đặt múi giờ trước khi nạp các module khác.

const path = require('path');
const express = require('express');
const db = require('./db');
const kafka = require('./kafka');
const config = require('./config');
const { errorHandler } = require('./errors');

config.assertConfig();

const app = express();
app.disable('x-powered-by');

app.use(express.json({ limit: '1mb' }));

app.use(express.static(path.join(__dirname, '..', 'public')));

app.use('/api/health', require('./routes/health'));
app.use('/api/login', require('./routes/login'));
app.use('/api/tickets', require('./routes/tickets'));
app.use('/api/gates', require('./routes/gates'));
app.use('/api/scanners', require('./routes/scanners'));
app.use('/api/events', require('./routes/events'));
app.use('/api/scan', require('./routes/scan'));
app.use('/api/dashboard', require('./routes/dashboard'));

app.use('/api', (req, res) => {
  res.status(404).json({
    error: { code: 'NOT_FOUND', message: `Không có endpoint ${req.method} ${req.originalUrl}` },
  });
});

app.use(errorHandler);

const server = app.listen(config.apiPort, () => {
  console.log(`[api] listening on :${config.apiPort} (TZ=${process.env.TZ})`);
});

async function shutdown(signal) {
  console.log(`[api] ${signal} received, shutting down...`);
  server.close();
  await Promise.allSettled([kafka.close(), db.close()]);
  process.exit(0);
}
process.on('SIGTERM', () => shutdown('SIGTERM'));
process.on('SIGINT', () => shutdown('SIGINT'));
