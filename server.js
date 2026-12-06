const express = require('express');
const cors = require('cors');
const path = require('path');
const crypto = require('crypto');

const app = express();
const PORT = process.env.PORT || 3010;

app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));

const DOWNLOAD_CHUNK = 4 * 1024 * 1024; // 4 MB
const DOWNLOAD_BUFFER = crypto.randomBytes(DOWNLOAD_CHUNK);

app.get('/speed/ping', (req, res) => {
  res.set('Cache-Control', 'no-store');
  res.send('pong');
});

app.get('/speed/download', (req, res) => {
  res.set({
    'Cache-Control': 'no-store, no-cache, must-revalidate',
    'Content-Type': 'application/octet-stream',
    'Content-Length': String(DOWNLOAD_BUFFER.length),
  });
  res.end(DOWNLOAD_BUFFER);
});

app.post('/speed/upload', express.raw({ type: '*/*', limit: '50mb' }), (req, res) => {
  res.set('Cache-Control', 'no-store');
  res.json({ received: req.body ? req.body.length : 0 });
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(PORT, () => {
  console.log(`Linecheck server listening on http://localhost:${PORT}`);
});
